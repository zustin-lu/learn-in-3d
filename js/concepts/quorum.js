// Quorum: 5 người giữ sổ giá. Ghi W cuốn, đọc R cuốn, W + R > N thì hai nhóm luôn giao nhau.
const N = 5, FOOT = { y: -.1, z: 1.35 };

export default {
  real: '5 cuốn sổ giá',
  map: [['Người giữ sổ', 'Bản sao (replica)'], ['Báo cả 5 người, chờ W người gật', 'Ghi chờ W bản xác nhận'], ['Hỏi giá R người', 'Đọc từ R bản, lấy bản mới nhất'], ['Người đã gật và được hỏi', 'Phần giao, nhờ W + R > N']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Năm bạn giữ năm cuốn sổ giá. Đổi giá thì chờ ba bạn gật là xong. Lúc cần biết giá thì hỏi ba bạn bất kỳ, thế nào cũng có một bạn biết giá mới.',
  kid: ['Sao báo ba, hỏi ba thì chắc chắn trúng ạ?',
    ['Vì ba với ba là sáu, mà chỉ có năm bạn, nên phải có một bạn trùng.', '“Na đếm trên ngón tay, đúng thật!”'],
    ['Vì W + R > N nên write quorum và read quorum luôn có phần giao nhau.', '“Vê-kép cộng rờ là toán lớp mấy ạ?” Đúng, nhưng Na cần con số thật. Thử đếm: ba, ba và năm.'],
    ['Vì mấy bạn giữ sổ sẽ kể cho nhau nghe ngay lập tức nên ai cũng biết.', '“Có bạn đang ngủ thì sao ạ?” Tin luôn tới trễ một nhịp, nên không dựa vào chuyện kể nhau được.']],
  gaps: [
    ['Báo ba, mà chỉ hỏi hai thì sao?', 'Có thể gặp đúng hai bạn chưa biết, thế là nghe giá cũ.', 'Kéo “Ghi W =” về 3, “Đọc R =” về 2, bấm “Đổi giá, rồi hỏi”.'],
    ['Hai bạn ngủ quên thì sao ạ?', 'Còn ba bạn, vẫn đủ để báo và hỏi. Ba bạn ngủ thì đành chờ.', 'Bấm “Thêm người ngủ”.'],
    ['Nghe hai giá khác nhau thì tin ai?', 'Tin cuốn có số lần sửa lớn hơn. Mỗi lần đổi giá là đánh thêm một số.'],
  ],
  when: ['Dữ liệu nhân nhiều bản mà phải đọc đúng', 'Muốn chịu được vài máy chết khi ghi', 'Cassandra: chọn W, R theo từng lệnh (DynamoDB thì không)'],
  cost: ['W hoặc R càng lớn thì càng chậm', 'Thiếu người thức là không ghi hay đọc được', 'Vẫn cần version để biết bản nào mới hơn'],
  numbers: [['Cấu hình hay gặp', 'N3 W2 R2'], ['N = 3 chịu được', '1 máy chết'], ['N = 5 chịu được', '2 máy chết']],
  say: 'Tôi nhân dữ liệu ra 3 bản, ghi chờ 2 bản và đọc 2 bản. Vì 2 + 2 > 3 nên lần đọc nào cũng gặp ít nhất một bản mới, và mất một máy vẫn chạy.',
  deep: [
    ['Strong và eventual consistency khác nhau sao?', 'Strong: ghi xong là ai đọc cũng thấy bản mới. Eventual: một lúc sau các bản mới giống nhau, đổi lại nhanh hơn. Số like thì eventual là đủ. DynamoDB cho chọn kiểu đọc theo từng lệnh.'],
    ['W = 1, R = 1 có khi nào hợp lý?', 'Có, khi cần nhanh và chấp nhận đọc cũ một chút: lượt xem, log, cảm biến. Bản cũ được sửa dần nhờ read repair.'],
    ['W + R > N đã chắc tuyệt đối chưa?', 'Chưa hẳn. Hai lượt ghi cùng lúc, hoặc một lượt ghi dở, vẫn có thể cho kết quả lẫn lộn. Cần version để phát hiện, hoặc một leader xếp thứ tự ghi như Raft.'],
  ],
  quiz: [
    { q: 'N = 3. Cặp nào bảo đảm đọc luôn gặp bản mới nhất?', a: ['W = 1, R = 2', 'W = 2, R = 2', 'W = 1, R = 1'], ok: 1, why: '2 + 2 = 4 > 3 nên nhóm ghi và nhóm đọc luôn chung ít nhất một bản.' },
    { q: 'Hệ thống đọc rất nhiều, ghi rất ít, vẫn cần đọc đúng. Chọn gì với N = 3?', a: ['W = 1, R = 3', 'W = 3, R = 1', 'W = 1, R = 1'], ok: 1, why: 'Đọc 1 bản là nhanh nhất. Ghi đủ 3 bản chậm hơn nhưng hiếm. Đổi lại một máy chết là không ghi được.' },
    { q: 'N = 5, W = 3, R = 3. Hai máy chết cùng lúc thì sao?', a: ['Vẫn ghi và đọc đúng', 'Ghi được nhưng đọc sai', 'Dừng hẳn cả ghi lẫn đọc'], ok: 0, why: 'Còn 3 máy sống, vừa đủ W = 3 và R = 3. Chết thêm một máy nữa thì phải dừng.' },
  ],

  demo(k) {
    const { G, C } = k, OLD = '20k', NEW = '25k';
    k.platform(11, 6.4, '#f6ead0', .14);
    const X = i => -4 + i * 2, Z = i => -1.3 - (i === 2 ? .5 : i % 4 ? .3 : 0), Y = .14;
    const pads = k.many(G.cyl(.86, .86, .05, 32), N, { shadow: false }), people = [], boards = [], tag = [];
    for (let i = 0; i < N; i++) {
      pads.set(i, X(i), Y + .01, Z(i)).color(i, '#e2cda2');
      const p = k.person([C.sky, C.purple, C.orange, C.mint, C.red][i]); p.position.set(X(i), Y, Z(i) - .25); people.push(p);
      k.build([[G.box(1.1, .08, .6, .03), C.wood, 0, .56, 0], [G.box(.08, .54, .5, .02), C.woodDark, -.46, .27, 0], [G.box(.08, .54, .5, .02), C.woodDark, .46, .27, 0], [G.box(.86, .5, .06, .03), C.navy, 0, .84, .1, { rx: -.2 }]], 'qdesk').position.set(X(i), Y, Z(i) + .5);
      const s = k.sign(OLD, .76, .42); s.position.set(X(i), Y + .85, Z(i) + .642); s.rotation.x = -.2; boards.push(s);
      tag.push(k.explain(p, `Sổ ${i + 1}`, () => i >= N - asleep ? 'đang ngủ, không ghi cũng không đọc được.' : 'một bản sao. Giữ một cuốn sổ giá giống mọi người.', { y: 1.45 }));
    }
    const boss = k.person(C.yellow, { hat: 'cap', hatColor: C.red }), guest = k.person(C.pink, { hair: '#7a4b2a' });
    boss.position.set(-3, Y, 1.55); guest.position.set(3, Y, 1.55); boss.rotation.y = guest.rotation.y = Math.PI;
    k.explain(boss, 'Chủ quán (ghi)', () => `đổi giá xong phải chờ đủ ${W} người gật đầu.`, FOOT);
    const say = k.explain(guest, 'Khách (đọc)', () => `hỏi ${R} người rồi tin cuốn sổ có version mới nhất.`, FOOT);
    const toW = [], toR = [];
    for (let i = 0; i < N; i++) { toW.push(k.path([[-3, 1, 2.1], [X(i), 1.05, Z(i) + .6]], { lift: 1.3 })); toR.push(k.path([[3, 1, 2.1], [X(i), 1.05, Z(i) + .6]], { lift: 1.3 })); }

    let W = 1, R = 1, asleep = 0;
    const sum = () => { k.stat('sum', `${W} + ${R} ${W + R > N ? '>' : '≤'} ${N}`, W + R > N ? 'good' : 'bad'); k.stat('ok', '–'); k.stat('ov', Math.max(0, W + R - N)); };
    const reset = () => {
      for (let i = 0; i < N; i++) { const z = i >= N - asleep; boards[i].set(OLD); pads.color(i, z ? '#bab4a5' : '#e2cda2'); people[i].rotation.z = z ? .5 : 0; people[i].position.x = X(i) + (z ? .15 : 0); tag[i].text(z ? 'Zzz' : `Sổ ${i + 1}`).cls(z ? 'off' : ''); }
      say.text('Khách (đọc)').cls(''); sum();
    };
    const play = () => k.run(async () => {
      reset(); const up = N - asleep;
      if (up < W) { k.note(`Cần ${W} người xác nhận mà chỉ còn ${up} người thức: không ghi được.`, 'bad'); k.stat('ok', 'Từ chối ghi', 'bad'); k.shake(boss); return; }
      k.note(`Chủ quán đổi giá thành ${NEW}, báo cả ${N} người, chờ ${W} người gật.`);
      // Tin bay tới mọi người đang thức. W người đầu gật ngay, số còn lại nhận trễ (~7 giây) nên lúc khách hỏi vẫn là giá cũ.
      for (let i = W; i < up; i++) k.wait(i * 160).then(() => k.send(toW[i], { color: C.gray, speed: toW[i].len / 7, size: .13 })).then(() => { boards[i].set(NEW, C.yellow); tag[i].text('Tới trễ'); });
      await Promise.all(Array.from({ length: W }, (_, i) => k.wait(i * 160).then(() => k.send(toW[i], { color: C.yellow, speed: 5.5, size: .16 })).then(() => { boards[i].set(NEW, C.yellow); pads.color(i, C.yellow); k.puff([X(i), 1.2, Z(i) + .5], { n: 5, color: C.yellow }); })));
      await k.wait(450);
      if (up < R) { k.note(`Cần hỏi ${R} người mà chỉ còn ${up} người thức: không đọc được.`, 'bad'); k.stat('ok', 'Từ chối đọc', 'bad'); k.shake(guest); return; }
      k.note(`Khách hỏi giá ${R} người, xui thì hỏi trúng người chưa nhận tin.`);
      let hit = false;
      await Promise.all(Array.from({ length: R }, (_, n) => { const i = up - 1 - n; return k.wait(n * 160).then(() => k.send(toR[i], { color: C.pink, speed: 6, size: .15 })).then(() => { const fresh = i < W; hit ||= fresh; pads.color(i, fresh ? C.mint : C.pink); return k.send(toR[i], { color: fresh ? C.mint : C.gray, speed: 6, size: .15, rev: true }); }); }));
      if (hit) { say.text(`Giá ${NEW}, đúng!`).cls('good'); k.stat('ok', `${NEW}, mới`, 'good'); k.puff(guest.position.clone().setY(1.6), { n: 14, color: [C.mint, C.yellow] }); k.note(W + R > N ? 'Hai nhóm chắc chắn chung người (ô xanh lá), nên luôn thấy giá mới.' : 'Lần này gặp may vì có người ngủ. W + R ≤ N thì không bảo đảm.', W + R > N ? 'good' : ''); }
      else { say.text(`Giá ${OLD}?`).cls('hot'); k.stat('ok', `${OLD}, cũ`, 'bad'); k.shake(guest); k.note(`Không ai được hỏi có giá mới. W + R mới bằng ${W + R}, phải lớn hơn ${N}.`, 'bad'); }
    });
    reset();

    return {
      fit: { center: [0, .95, .2], box: [10.6, 2.9, 6], az: .16, pol: .98, tall: { box: [10, 3, 5.6], az: 0, pol: .86 } },
      stats: [['sum', 'W + R so với N'], ['ov', 'Chung ít nhất'], ['ok', 'Khách thấy giá']],
      controls: [
        { type: 'btn', id: 'go', label: 'Đổi giá, rồi hỏi', main: true },
        { type: 'range', id: 'w', label: 'Ghi W =', min: 1, max: 5, value: 1 },
        { type: 'range', id: 'r', label: 'Đọc R =', min: 1, max: 5, value: 1 },
        { type: 'btn', id: 'nap', label: 'Thêm người ngủ' },
      ],
      hello: 'Bấm “Đổi giá, rồi hỏi”. Sau đó tăng W và R tới khi khách luôn đúng.',
      on(id, v) {
        if (id === 'w') W = v; if (id === 'r') R = v;
        if (id === 'nap') asleep = (asleep + 1) % 4;
        if (id === 'go') return play();
        k.run(async () => reset());
        if (id !== 'nap') k.note(W + R > N ? `W + R = ${W + R}: hai nhóm buộc phải có người chung. Thử lại xem.` : `W + R = ${W + R}, chưa vượt ${N}: vẫn có thể hỏi trúng toàn sổ cũ.`);
        if (id === 'nap') k.note(asleep ? `${asleep} người ngủ, còn ${N - asleep} người. Bấm đổi giá để xem có đủ không.` : 'Mọi người đã thức lại.');
      },
      tick(dt, t) { for (let i = 0; i < N; i++) if (i < N - asleep) people[i].children[0].position.y = Math.abs(Math.sin(t * 1.8 + i)) * .025; },
    };
  },
};
