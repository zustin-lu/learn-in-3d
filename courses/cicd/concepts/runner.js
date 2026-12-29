// Giờ cao điểm ở bếp: việc xếp hàng trước lò. Ít máy thì chờ, máy dùng lại thì dính đồ cũ, máy thuê thì mỗi việc một máy sạch.
import { makeNode } from '../world/models.js';

export default {
  real: 'Bếp giờ cao điểm',
  map: [['Cái lò trong bếp', 'Runner'], ['Bánh chờ tới lượt nướng', 'Job trong hàng chờ'], ['Mượn lò mới, xong thì trả', 'Runner thuê (hosted)'], ['Lò nhà, phải tự lau', 'Runner tự nuôi (self-hosted)']],
  plain: 'Tám bạn cùng làm bánh mà bếp chỉ có một cái lò. Bạn cuối đứng chờ dài cổ. Mở thêm lò thì nhanh, và lò nào nướng xong cũng phải lau, kẻo bánh sau dính mùi bánh trước.',
  kid: ['Sao không mua thật nhiều lò cho khỏi chờ ạ?',
    ['Vì hết giờ đông thì lò đứng không mà vẫn tốn tiền. Đông thì mượn thêm, vắng thì trả.', '“Giống mượn thêm ghế lúc nhà có tiệc!”'],
    ['Vì nên autoscale runner theo độ dài queue, để job nào cũng có máy mà không phí tiền.', '“Ớt-tô gì ạ?” Đúng, mà Na không hình dung được. Kể chuyện nhà có tiệc đi.'],
    ['Vì nhiều lò quá thì bánh chín chậm lại, chỉ một cái lò thì lúc nào cũng nhanh hơn cả.', '“Thật ạ?” Không đâu. Thêm lò là bớt chờ thật, chỉ có lúc vắng thì phí.']],
  gaps: [
    ['Lò nhà thì lần nào cũng phải lau ạ?', 'Ừ. Không lau thì bánh sau dính đồ của bánh trước, hỏng mà chẳng biết tại đâu.', 'Chọn “Máy nhà”, bấm “8 người đẩy code”.'],
    ['Lò mượn thì có gì dở không?', 'Lần nào cũng phải bày đồ ra lại từ đầu, nên mỗi mẻ lâu hơn một chút.', 'Chọn “Máy thuê”, bấm “8 người đẩy code”.'],
    ['Bao nhiêu lò thì vừa?', 'Nhìn vào lúc đông nhất. Chờ lâu quá thì thêm, lò đứng không nhiều quá thì bớt.', 'Kéo “Số máy”, rồi bấm lại.'],
  ],
  when: ['Việc chạy nhanh mà đứng chờ lâu: đang thiếu máy', 'Đội đông, hay đẩy code vào cùng một giờ', 'Cần máy riêng: máy Mac, GPU, mạng nội bộ'],
  cost: ['Máy nhà: tự vá, tự dọn, tự canh ổ đĩa đầy', 'Máy thuê: lần nào cũng cài lại từ đầu', 'Nhiều máy mà lúc vắng không bớt thì phí tiền'],
  numbers: [['Đẩy code xong, nên biết kết quả sau', '~10 phút'], ['Job dài nhất trên máy của GitHub', '6 giờ'], ['Job dài nhất trên máy tự nuôi', '5 ngày']],
  say: 'Tôi nhìn thời gian chờ trước: việc chạy 5 phút mà chờ 35 phút là thiếu runner. Tôi cho runner tăng giảm theo hàng chờ, và mỗi job một máy sạch để không dính đồ của job trước.',
  deep: [
    ['Khi nào nên tự nuôi runner?', 'Khi cần phần cứng riêng hoặc phải vào mạng nội bộ. Đổi lại phải tự vá, tự dọn. Riêng repo công khai thì GitHub khuyên gần như đừng dùng: ai cũng mở được pull request rồi chạy code trên máy bạn.'],
    ['Làm sao để máy tự nuôi lúc nào cũng sạch?', 'Cho mỗi máy làm đúng một job rồi bỏ. GitHub có just-in-time runner làm việc này. Trên Kubernetes thì Actions Runner Controller tự tạo và tự bớt runner dùng một lần.'],
    ['Đẩy code liên tục, hàng chờ toàn lần chạy cũ thì sao?', 'Cho các lần chạy của cùng một nhánh vào một concurrency group rồi bật cancel-in-progress: có lần đẩy mới thì hủy lần đang chạy, máy khỏi làm việc thừa.'],
  ],
  quiz: [
    { q: 'Buổi sáng CI mất 6 phút, 2 giờ chiều mất 40 phút, dù code gần như nhau. Nghi gì trước?', a: ['Test chậm dần theo giờ trong ngày', 'Thiếu máy nên việc phải xếp hàng', 'Cache hết hạn đúng lúc giữa trưa'], ok: 1, why: 'Chỉ chậm lúc đông người là dấu hiệu xếp hàng. Xem thời gian chờ máy trước khi đi sửa test.' },
    { q: 'Bài test đỏ trên máy tự nuôi, chạy trên máy mới tinh thì xanh. Vì sao?', a: ['Máy tự nuôi còn sót đồ của lượt trước', 'Máy mới chạy nhanh nên bỏ sót lỗi', 'Test chỉ đúng khi được chạy lần đầu'], ok: 0, why: 'File tạm, cổng đang mở, gói cũ còn sót lại làm hỏng lượt sau. Mỗi job một máy sạch là hết.' },
    { q: 'Repo công khai, đội muốn dùng máy của công ty làm runner cho rẻ. Nguy hiểm nhất ở đâu?', a: ['Máy công ty yếu nên kết quả test sẽ sai lệch', 'Mỗi job chỉ được chạy tối đa 6 giờ trên máy đó', 'Người lạ mở pull request, code của họ chạy trên máy đó'], ok: 2, why: 'Ai cũng mở được pull request vào repo công khai. Code lạ chạy trong máy nhà là đã vào tới mạng nội bộ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, N = 8, OV = [[1.75, -1.5], [4.2, -1.5], [1.75, 1.15], [4.2, 1.15]], BODY = [C.mint, C.sky, C.orange, C.pink, C.purple, C.yellow, C.blue, C.wood];
    k.platform(11.8, 6, '#ecdcc0', Y);
    const team = k.crowd(N, BODY), px = i => -5.2 + (i % 2) * .85, pz = i => -1.75 + (i >> 1) * 1.1 + (i % 2) * .3; for (let i = 0; i < N; i++) team.set(i, px(i), pz(i), 1.2, .9, Y);
    const belt = k.build([[G.box(3.7, .14, .9, .05), C.dark, 0, .72, 0], [G.box(3.74, .13, .09, .03), C.yellow, 0, .77, .47], [G.box(3.74, .13, .09, .03), C.yellow, 0, .77, -.47], ...[-1.5, 0, 1.5].map(x => [G.box(.12, .66, .7, .03), C.steel, x, .34, 0])]); belt.position.set(-1.65, Y, .1);
    const post = k.build([[G.box(.1, 1.7, .1, .03), C.woodDark, 0, .85, 0], [G.box(1.5, .7, .1, .06), C.wood, 0, 1.95, 0]]); post.position.set(-1.65, Y, -2.2);
    const clock = k.sign('14:00', 1.34, .54, { bg: C.navy, fg: '#ffe9a8' }); clock.position.set(-1.65, Y + 1.95, -2.13);
    // Mỗi máy là một cái lò; vụn rơi quanh chân lò là đồ việc trước bỏ lại
    k.build(OV.map(([x, z]) => [G.box(1.9, .05, 1.8, .02), '#dfcdaa', x, Y + .02, z]));
    const ov = OV.map(([x, z]) => { const g = makeNode(k, { k: 'build' }); g.position.set(x, Y, z); return g; }), dirt = k.many(G.box(.2, .13, .17, .04), 32);
    const box = k.many(G.box(.34, .32, .46, .05), N), J = Array.from({ length: N }, () => ({ p: [0, 0, 0], t: [0, 0, 0] })), to = (i, x, y, z) => { J[i].t = [x, y, z]; }, slot = j => [-.02 - j * .44, Y + .95, .1];
    k.label([-4.75, 1.75, -1.9], '8 người', { onTap: () => k.note('8 người: vừa nghỉ trưa xong, ai cũng đẩy code cùng một lúc.') });
    const beltL = k.explain(belt, 'Hàng chờ', 'mỗi hộp là một việc (job). Hết máy rảnh thì nằm đây.', { y: 1.35, x: -.5 });
    const ovL = ov.map((o, m) => k.explain(o, 'Máy ' + (m + 1), () => kind === 'self' ? 'máy nhà (self-hosted). Chạy xong còn nguyên đồ cũ, phải tự dọn.' : 'máy thuê (hosted). Có việc mới bật, xong việc là bỏ luôn.', { y: 2.25 }));

    let kind = 'self', n = 1;
    const time = m => clock.set(`${14 + (m / 60 | 0)}:${String(m % 60).padStart(2, '0')}`, C.navy, '#ffe9a8');
    const reset = () => {
      for (let i = 0; i < N; i++) { J[i].p = [px(i), Y + 1.36, pz(i)]; to(i, ...J[i].p); box.set(i, ...J[i].p).color(i, BODY[i]); } for (let i = 0; i < 32; i++) dirt.hide(i).color(i, [C.pink, C.woodDark, C.yellow, C.sky][i % 4]);
      ov.forEach((o, m) => { o.visible = m < n; o.position.set(OV[m][0], Y, OV[m][1]); k.state(o, kind === 'self' ? null : 'ghost'); ovL[m].show(m < n).text(kind === 'self' ? 'Máy ' + (m + 1) : 'Chưa bật').cls(kind === 'self' ? '' : 'off'); });
      beltL.text('Hàng chờ').cls(''); time(0); k.stat('wait', '–'); k.stat('idle', '–'); k.stat('bad', 0);
    };
    const rush = () => k.run(async () => {
      reset(); const own = kind === 'self', M = own ? 5 : 6, R = Math.ceil(N / n);
      k.note(`Hai giờ chiều, 8 người cùng đẩy code. ${n < 2 ? 'Chỉ có 1 máy' : `Có ${n} máy`}, mỗi việc ~${M} phút.`);
      for (let i = 0; i < N; i++) { to(i, ...slot(i)); await k.wait(70); } await k.wait(450);
      for (let r = 0; r < R; r++) {
        const now = [...Array(N).keys()].slice(r * n, r * n + n), left = Math.max(0, N - (r + 1) * n);
        for (let j = (r + 1) * n; j < N; j++) to(j, ...slot(j - (r + 1) * n));
        beltL.text(left ? `Còn chờ: ${left}` : 'Hết hàng chờ').cls(left > 3 ? 'hot' : left ? '' : 'good'); k.stat('wait', r ? `~${r * M} phút` : '0 phút', r * M > 20 ? 'bad' : r * M > 10 ? 'warn' : 'good');
        now.forEach((i, m) => { to(i, OV[m][0], Y + .75, OV[m][1] + .1); if (!own) { k.state(ov[m], null); k.pop(ov[m]); ovL[m].text('Máy mới').cls('good'); } });
        await k.tween(own ? 800 : 880, t => time(r * M + Math.floor(M * t)), k.ease.lin);
        now.forEach((i, m) => {
          const fail = own && r === 1 && !m, [x, z] = OV[m]; box.color(i, fail ? C.red : C.mint); to(i, px(i), Y + 1.36, pz(i)); k.puff([x + .48, 2.3, z - .35], { n: 4, color: fail ? C.red : '#ffffff', g: -.4, spread: .3, up: .5 });
          if (fail) { k.shake(ov[m]); k.stat('bad', 1, 'bad'); k.note('Một việc đỏ oan: code đúng, nhưng máy còn file của việc trước.', 'bad'); ovL[0].text('Dính đồ cũ').cls('hot'); }
          if (own) for (const q of [0, 1]) { const d = (r * 2 + q) % 8; dirt.set(m * 8 + d, x - .8 + d * .23, Y + .17, z + 1.02 + (d % 3) * .1, 1, d); }
          else { k.state(ov[m], 'ghost'); ovL[m].text('Đã trả').cls('off'); }
        });
      }
      const w = (R - 1) * M, idle = own ? Math.round(100 - 4000 / (60 * n)) : 0; await k.wait(900);
      k.stat('idle', idle + '%', idle > 50 ? 'bad' : idle ? 'warn' : 'good');
      if (own) { time(60); if (n > 1) ovL.forEach((l, m) => m < n && l.text('Rảnh').cls('off')); }
      if (own && n < 2) k.note(`Người cuối đợi ~${w} phút mới tới lượt, lại có một việc đỏ oan. Kéo “Số máy” lên thử.`, 'bad');
      else if (own) k.note(`Chờ ít hơn, nhưng tính tới 15:00 thì ${n} máy đứng không ${idle}% thời gian, và vẫn đỏ oan.`, 'bad');
      else if (n < 2) k.note(`Hết đỏ oan. Nhưng một máy thì người cuối vẫn chờ ~${w} phút, kéo “Số máy” lên.`, 'bad');
      else k.note('Mỗi việc một máy sạch, xong thì trả. Đổi lại, việc nào cũng mất thêm ~1 phút cài đồ.', 'good');
    });
    reset();

    return {
      fit: { center: [-.2, .95, -.1], box: [11.6, 2.7, 5.6], az: .16, pol: .98, tall: { box: [11.4, 2.6, 5.6], az: .04, pol: .84 } },
      stats: [['wait', 'Người cuối chờ'], ['idle', 'Máy đứng không'], ['bad', 'Việc đỏ oan']],
      controls: [
        { type: 'seg', id: 'kind', label: 'Loại máy', options: [['self', 'Máy nhà'], ['host', 'Máy thuê']], value: 'self' },
        { type: 'range', id: 'n', label: 'Số máy', min: 1, max: 4, value: 1 },
        { type: 'btn', id: 'go', label: '8 người đẩy code', main: true },
      ],
      hello: 'Hai giờ chiều, cả đội cùng đẩy code mà chỉ có một máy. Bấm “8 người đẩy code”.',
      on(id, v) { if (id === 'go') return rush(); if (id === 'n') n = v; else kind = v; k.run(async () => reset()); k.note(id === 'n' ? (n < 2 ? 'Còn một máy, việc phải xếp hàng.' : `${n} máy chạy cùng lúc.`) : kind === 'self' ? 'Máy của mình, bật suốt ngày. Việc sau dùng lại máy của việc trước.' : 'Có việc thì bật máy mới tinh, làm xong là bỏ.'); },
      tick(dt) { const s = Math.min(1, dt * 8); for (let i = 0; i < N; i++) { const { p, t } = J[i]; let d = 0; for (let q = 0; q < 3; q++) { const v = t[q] - p[q]; d += Math.abs(v); p[q] += v * s; } if (d > .002) box.set(i, ...p); } },
    };
  },
};
