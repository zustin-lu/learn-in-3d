export default {
  real: 'Quầy xin báo cáo',
  map: [['Cửa tự đóng sau 30 giây', 'Hết giờ chờ (timeout) ở cổng'], ['Phiếu hẹn có số', '202 Accepted + mã việc (job id)'], ['Thợ làm phía sau', 'Hàng đợi (queue) và worker'], ['Bảng báo tới lượt', 'Địa chỉ xem trạng thái: GET /jobs/27']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé nhờ cô in một trăm tấm hình. Đứng chờ thì mỏi chân, cửa còn đóng mất. Cô đưa tờ hẹn số 27, bé ra ghế ngồi chơi. Bảng hiện số 27 là bé tới lấy.',
  kid: ['Sao cô không bảo bé đứng chờ luôn cho xong ạ?',
    ['Vì lâu quá thì cửa đóng, bé tưởng hỏng nên xin lại, cô phải in hai lần.', '“À, cầm số thì khỏi sợ mất phần!”'],
    ['Vì request sẽ timeout, nên trả 202 kèm job id rồi để worker làm sau.', '“Uốc-cơ là ai ạ?” Đúng hết, nhưng bé chỉ cần nghe tới tờ hẹn có số.'],
    ['Vì có tờ hẹn trong tay thì máy in chạy nhanh hơn, hình xong sớm hơn.', '“In hai phút giờ còn một phút ạ?” Không, in vẫn lâu y như cũ. Chỉ là bé khỏi đứng chờ, và cô khỏi làm trùng.']],
  gaps: [
    ['Làm sao biết xong chưa ạ?', 'Nhìn bảng có số của mình. Hoặc dặn cô khi nào xong thì gọi, khỏi phải nhìn hoài.', 'Chọn “Phiếu hẹn”, bấm “Xin báo cáo” rồi nhìn tấm bảng.'],
    ['Bé sốt ruột, xin thêm lần nữa thì sao?', 'Cô thấy việc này đang làm rồi nên đưa lại đúng số cũ, không làm thêm.', 'Chọn “Phiếu hẹn”, bấm “Xin báo cáo”: hai máy kia vẫn nghỉ.'],
    ['Vậy việc nào cũng đưa tờ hẹn ạ?', 'Không. Việc nhanh thì chờ luôn cho gọn. Tờ hẹn bắt người ta phải quay lại thêm một lần.', 'Chọn “Đứng chờ”, kéo “Báo cáo làm mất” xuống 10 giây.'],
  ],
  when: ['Xuất báo cáo, nén ảnh, nhập file vài trăm nghìn dòng', 'Việc có lúc lâu hơn giờ chờ của cổng', 'Phải gọi bên thứ ba chậm hoặc hay lỗi'],
  cost: ['Phải lưu trạng thái từng việc, và dọn kết quả cũ', 'Bên gọi phải viết thêm phần hỏi lại hoặc nhận tin báo', 'Một việc có thể bị làm hai lần, worker phải chịu được'],
  numbers: [['Mã trả lời khi nhận việc', '202'], ['Nginx chờ mặc định', '60 giây'], ['Cổng REST của AWS, mặc định', '29 giây']],
  say: 'Việc quá vài giây thì tôi không giữ kết nối. API kiểm quyền, lưu việc, đẩy vào queue rồi trả 202 kèm địa chỉ xem trạng thái. Worker làm phía sau, client hỏi lại theo Retry-After hoặc nhận webhook. Đổi lại phải giữ trạng thái, chống làm trùng và dò việc bị kẹt.',
  deep: [
    ['Lưu việc xong, chưa kịp đẩy vào queue thì máy sập?', 'Khách cầm phiếu mà không ai làm. Ghi việc và ghi tin chờ gửi trong cùng một transaction (outbox), rồi một tiến trình khác đẩy tin sang queue. Dễ sai: tưởng hai lệnh đặt cạnh nhau là chắc.'],
    ['Làm sao để một việc không chạy hai lần?', 'Phía gọi: POST nhận Idempotency-Key, key cũ thì trả lại mã việc cũ. Phía worker: queue thường giao ít nhất một lần, nên việc phải chạy lại được mà không hại, ví dụ ghi đè đúng một file kết quả theo mã việc.'],
    ['Việc hỏng thì trang trạng thái trả mã HTTP nào?', 'Thường vẫn 200, vì câu hỏi “việc tới đâu” đã được trả lời. Trong thân ghi failed kèm lý do và có nên thử lại không. Trả 500 ở đây thì client tưởng trang trạng thái hỏng và hỏi mãi.'],
  ],
  quiz: [
    { q: 'Đối tác B đổi /jobs/27 thành /jobs/28 và xem được báo cáo của đối tác C. Sửa thế nào?', a: ['Kiểm chủ của việc ở mỗi lần xem', 'Đổi mã việc sang UUID là đủ', 'Bắt buộc gọi qua HTTPS'], ok: 0, why: 'Mã khó đoán chỉ làm khó dò, lộ đường dẫn là xem được. HTTPS chỉ che trên đường đi. Phải hỏi: việc này có phải của người đang gọi không?' },
    { q: 'Xuất báo cáo thường mất 3 giây, cuối tháng lên 90 giây và bị gọi lại liên tục. Nên làm gì?', a: ['Tăng giờ chờ của cổng lên 120 giây', 'Dặn đối tác đừng thử lại nhiều', 'Trả 202 rồi làm ở phía sau'], ok: 2, why: 'Tăng giờ chờ thì kết nối bị giữ lâu hơn, năm sau báo cáo dài thêm lại gãy. Dặn thì không ép được ai. Tách ra phía sau thì việc dài mấy cũng không rớt kết nối.' },
    { q: '500 đối tác hỏi trạng thái mỗi giây một lần, API sắp quá tải. Cách nào giảm tải mà vẫn báo kịp?', a: ['Trả 403 cho ai hỏi quá dày', 'Trả Retry-After và thêm webhook', 'Gộp kết quả vào câu trả lời 202'], ok: 1, why: '403 là không có quyền, hỏi dày thì phải là 429. Lúc trả 202 thì chưa có kết quả để gộp. Retry-After dặn bao lâu hãy hỏi lại, còn webhook thì khỏi cần hỏi.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [1.85, 3.45, 5.05], MZ = -.75, DUR = [10, 20, 60, 120, 300];
    const say = s => s < 60 ? s + ' giây' : s / 60 + ' phút';
    k.build([[G.box(5.6, Y, 5, .06), '#f4e3c3', -3.1, Y / 2, 0], [G.box(6, Y, 5, .06), '#d3dfe0', 2.75, Y / 2, 0]]);
    // Quầy có cửa cuốn, quay mặt về phía khách
    const q = k.build([[G.box(2.3, .92, .7, .06), C.white, 0, .46, 0], [G.box(2.6, .12, .95, .04), C.wood, 0, .98, .05], [G.box(1.9, .42, .03, .02), C.blue, 0, .48, .36], [G.box(.16, 3.1, .3, .04), C.blue, -1.27, 1.55, 0], [G.box(.16, 3.1, .3, .04), C.blue, 1.27, 1.55, 0], [G.box(2.8, .56, .56, .07), C.blue, 0, 2.94, .05]]);
    q.position.set(-.95, Y, .1); q.rotation.y = -.7;
    const plate = k.sign('Mở cửa 30 giây', 2.4, .42, { bg: C.white, fg: C.navy }); q.add(plate); plate.position.set(0, 2.94, .34);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); q.add(clerk); clerk.position.set(-.25, .5, -.55);
    const N = 11, slat = k.many(G.box(2.38, .15, .06, .02), N, { color: '#aab6b0' }); q.add(slat.mesh);
    const shut = f => { for (let i = 0; i < N; i++) { const y = 2.68 - f * 1.6 + .07 + i * .15; slat.set(i, 0, y, .12, y < 2.74 ? 1 : 0); } };
    slat.color(0, C.yellow);
    const late = k.sign('Hết giờ', 1.5, .55, { bg: C.red, fg: '#fff' }); q.add(late); late.position.set(0, 1.95, .2);
    // Bảng báo và ghế chờ
    const board = k.build([[G.box(2.5, 1.5, .12, .06), C.dark, 0, 2.25, 0], [G.cyl(.06, .06, 1.6, 10), C.steel, -.9, .8, 0], [G.cyl(.06, .06, 1.6, 10), C.steel, .9, .8, 0]]); board.position.set(-4.15, Y, -1.75); board.rotation.y = .16;
    const face = k.sign('', 2.3, .95, { bg: 'none', fg: '#fff' }), bar = k.mesh(G.box(2.1, .14, .04, .02), C.yellow, { emissive: C.yellow, glow: .35 }); board.add(face, bar); face.position.set(0, 2.36, .08); bar.position.set(0, 1.72, .08);
    const seat = k.build([[G.box(2.2, .12, .6, .04), C.wood, 0, .42, 0], [G.box(2.2, .5, .1, .03), C.wood, 0, .8, -.28], [G.box(.1, .4, .5, .02), C.woodDark, -.9, .2, 0], [G.box(.1, .4, .5, .02), C.woodDark, .9, .2, 0]]); seat.position.set(-4.15, Y, -.55); seat.rotation.y = .16;
    const me = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }), AT = [-2.55, Y, 1.35], SIT = [-3.85, Y + .36, -.42];
    // Ba máy làm báo cáo và ba người thợ
    const mac = X.map(x => { const g = k.build([[G.box(1.3, 1.02, 1.05, .08), C.white, 0, .51, 0], [G.box(1.16, .26, .9, .06), C.purple, 0, 1.13, 0], [G.box(1, .05, .16, .02), C.dark, 0, 1.25, 0], [G.box(.62, .34, .04, .02), C.dark, -.2, .62, .52], [G.box(.5, .06, .02, .01), C.mint, -.2, .68, .55, { f: 'glow' }], [G.box(.32, .06, .02, .01), C.yellow, -.29, .56, .55, { f: 'glow' }], [G.cyl(.15, .15, .08, 20), C.yellow, .38, .62, .53, { rx: Math.PI / 2 }]], 'may-bao-cao'); g.position.set(x, Y, MZ); return g; });
    const man = X.map(x => { const p = k.person(C.blue, { hat: 'hard' }); p.position.set(x + .32, Y, .5); p.rotation.y = -.35; return p; });
    const doc = X.map(() => k.sign('Báo cáo\ntháng 11', 1, 1.05, { bg: '#fffaf0', fg: C.navy }));
    const slip = k.sign('Tháng 11', .95, .42, { bg: C.yellow, fg: C.navy }), tick = k.sign('Phiếu\n27', .72, .62, { bg: C.yellow, fg: C.navy });
    const lost = k.label([X[1], 3.15, MZ], 'Ba bản giống nhau, không ai nhận', { tone: 'hot' }).show(false);

    let mode = 'wait', D = 120, stand = 0, busy = 0, got = 0; const prog = [0, 0, 0];
    k.explain(q, 'Quầy nhận việc', () => mode === 'wait' ? 'giữ khách đứng đó cho tới khi có báo cáo, hoặc hết 30 giây.' : 'ghi việc lại, đưa phiếu có số rồi tiếp người khác.', { y: 3.4 });
    const bl = k.explain(board, 'Bảng báo', () => mode === 'wait' ? 'chưa có, nên khách không biết việc tới đâu.' : 'xem được việc của mình tới đâu. Phiếu của ai thì chỉ người đó xem.', { y: 3.15 });
    const ml = k.explain(mac[1], 'Ba máy làm báo cáo', 'hãng chỉ có ba. Bận cả ba thì khách khác phải chờ.', { y: 1.6 });
    k.explain(me, 'Giao Lẹ', 'đối tác, cần báo cáo tháng 11 để tính tiền với tài xế.', { y: -.78 });
    const stats = () => { k.stat('stand', stand ? stand + ' giây' : '0', stand > 30 ? 'bad' : stand === 1 ? 'good' : ''); k.stat('busy', busy + '/3', busy > 1 ? 'bad' : ''); k.stat('got', got, got ? 'good' : stand > 29 ? 'bad' : ''); };
    const paint = () => { let on = 0; doc.forEach((d, i) => { d.visible = prog[i] > 0; if (d.visible) on = 1; d.position.set(X[i], Y + .66 + Math.min(1, prog[i]) * 1.1, MZ); }); ml.show(!on); };
    const show = (t, p, c) => { face.set(t); bar.visible = p > 0; bar.scale.x = Math.max(.01, p); bar.position.x = -1.05 * (1 - p); bar.material.color.set(c || C.yellow); bar.material.emissive.set(c || C.yellow); };
    const reset = () => { stand = busy = got = 0; prog.fill(0); paint(); shut(0); doc.forEach(d => d.scale.setScalar(1)); me.position.set(...AT); me.rotation.y = 1.75; slip.visible = tick.visible = false; lost.show(late.visible = false); show('Chưa có\nviệc nào', 0); stats(); };
    const give = async i => { slip.visible = true; slip.position.set(-1.6, Y + 1.6, .9); await k.hop(slip, { x: X[i], y: Y + 1.5, z: MZ + .3 }, .9, 520); slip.visible = false; k.puff([X[i], Y + 1.5, MZ], { color: C.yellow, n: 6 }); busy++; stats(); };
    const take = async i => { prog[i] = 1; paint(); const d = doc[i]; k.move(d, { s: .7 }, 800); await k.hop(d, { x: me.position.x + .55, y: me.position.y + .85, z: me.position.z + .35 }, 1.2, 800); got = 1; busy = 0; stats(); k.puff(d.position, { color: [C.mint, C.yellow], n: 12 }); };

    const waiting = async () => {
      for (let r = 0; r < 3; r++) {
        k.note(r ? `Tưởng hỏng, họ xin lại. Máy ${r + 1} làm thêm một bản y hệt!` : 'Giao Lẹ xin báo cáo, đứng ở quầy chờ. Máy 1 bắt đầu làm.', r ? 'bad' : '');
        await give(r); const s0 = stand, p0 = [...prog], T = Math.min(30, D);
        await k.tween(r ? 1050 : 1700, t => { shut(t * T / 30); stand = s0 + Math.round(t * T); for (let i = 0; i <= r; i++) prog[i] = Math.min(1, p0[i] + Math.max(.02, t * T / D)); paint(); stats(); }, k.ease.lin);
        if (D <= 30) { await take(0); shut(0); k.note(`Xong trong ${D} giây, cửa chưa kịp đóng. Việc nhanh thì chờ cũng được.`, 'good'); return; }
        late.visible = true; k.puff([-1.6, Y + 1.2, .9], { n: 10 }); k.note('Hết 30 giây, cửa tự đóng. Báo cáo thì vẫn đang làm dở.', 'bad'); await k.shake(me, r ? 500 : 1000, .04);
        if (r < 2) { late.visible = false; await k.tween(260, t => shut(1 - t)); }
      }
      const p0 = [...prog]; await k.tween(900, t => { for (let i = 0; i < 3; i++) prog[i] = p0[i] + (1 - p0[i]) * t; paint(); });
      lost.show(true); k.note(`Đứng ${stand} giây, ba máy cùng làm một việc, vẫn tay trắng.`, 'bad');
    };
    const ticket = async () => {
      k.note('Giao Lẹ xin báo cáo. Quầy ghi việc lại, giao cho thợ.'); await give(0); prog[0] = .02; paint();
      tick.visible = true; tick.position.set(-1.6, Y + 1.5, .9); stand = 1; stats(); show('Phiếu 27\nđang làm', .02); k.note('Một giây sau đã có phiếu số 27 (mã 202). Khỏi đứng chờ.', 'good');
      await k.hop(tick, { x: AT[0] + .5, y: Y + 1, z: AT[2] + .35 }, .7, 520); await k.wait(350);
      const p = { ...me.position }; me.rotation.y = -2; await k.tween(800, t => { me.position.set(p.x + (SIT[0] - p.x) * t, Y + (t > .8 ? (t - .8) * 5 * .36 : 0), p.z + (SIT[2] - p.z) * t); tick.position.set(me.position.x + .5, me.position.y + .75, me.position.z + .3); }); me.rotation.y = .25;
      const run = (a, b, ms) => k.tween(ms, t => { prog[0] = a + (b - a) * t; paint(); show('Phiếu 27\nđang làm', prog[0]); }, k.ease.lin);
      k.note('Thợ làm phía sau. Muốn biết tới đâu thì nhìn bảng.'); await run(.02, .5, 1500);
      k.note('Sốt ruột xin lần nữa: việc này có rồi, vẫn là phiếu 27.', 'good'); k.shake(tick, 700, .05); k.send(k.path([[-3.5, Y + 1.2, -.4], [-1.5, Y + 1.7, .7]], { lift: .8 }), { color: C.yellow, speed: 7 }); await run(.5, 1, 1500);
      show('Phiếu 27\nxong rồi', 1, C.mint); k.puff([-4.1, 2.6, -1.5], { color: C.mint, n: 12 }); k.note('Bảng báo xong. Đúng chủ phiếu 27 thì lấy được báo cáo.'); await k.wait(500); tick.visible = false; await take(0);
      k.note(D > 30 ? 'Đứng quầy 1 giây, một máy làm, hai máy còn rảnh cho người khác.' : `Việc ${D} giây mà cũng phát phiếu thì hơi rườm rà. Chờ luôn cho gọn.`, D > 30 ? 'good' : '');
    };
        const go = () => k.run(async () => { reset(); await (mode === 'wait' ? waiting() : ticket()); });
    const setMode = m => { mode = m; const g = m === 'wait' ? 'ghost' : null; k.state(board, g); face.visible = m !== 'wait'; bl.text(m === 'wait' ? 'Chưa có bảng báo' : 'Bảng báo'); plate.set(m === 'wait' ? 'Mở cửa 30 giây' : 'Phát phiếu hẹn', m === 'wait' ? C.white : C.yellow); k.run(async () => reset()); };
    setMode('wait');

    return {
      fit: { center: [.05, 1.5, 0], box: [11.5, 3.5, 4.4], az: -.2, pol: 1.13, tall: { box: [11.4, 3.3, 3.6], az: -.14, pol: 1.08 } },
      stats: [['stand', 'Đứng ở quầy'], ['busy', 'Máy bận'], ['got', 'Nhận được']],
      controls: [
        { type: 'seg', id: 'mode', options: [['wait', 'Đứng chờ'], ['tick', 'Phiếu hẹn']], value: 'wait' },
        { type: 'btn', id: 'go', label: 'Xin báo cáo', main: true },
        { type: 'range', id: 'dur', label: 'Báo cáo làm mất', min: 0, max: 4, value: 3, format: v => say(DUR[v]) },
      ],
      hello: 'Báo cáo tháng mất 2 phút. Bấm “Xin báo cáo” xem khách chờ nổi không.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'wait' ? 'Khách phải đứng ở quầy cho tới khi xong.' : 'Quầy đưa phiếu có số rồi làm sau. Xin báo cáo lại xem.'); }
        if (id === 'dur') { D = DUR[v]; k.run(async () => reset()); k.note(D > 30 ? `Báo cáo mất ${say(D)}, lâu hơn 30 giây cửa mở.` : `Báo cáo mất ${say(D)}, kịp trước khi cửa đóng.`); }
        if (id === 'go') go();
      },
      tick(dt, t) { for (let i = 0; i < 3; i++) man[i].children[0].position.y = prog[i] > 0 && prog[i] < 1 ? Math.abs(Math.sin(t * 7 + i)) * .07 : 0; },
    };
  },
};
