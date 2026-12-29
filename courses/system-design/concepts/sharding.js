// Tủ hồ sơ chia theo khóa. So hai cách chọn tủ: chia dư (hash % N) và vòng băm (consistent hashing).
const N = 36, POS = [0, .5, .25, .75, .125], COL = ['#ffc845', '#ff6b57', '#14b883', '#a58bef', '#ff9d4d'];
// Băm cố định cho 36 hồ sơ; h/997 cũng là vị trí trên vòng.
const HASH = Array.from({ length: N }, (_, i) => (i * 255 + 40) % 997);
export const owner = (mode, h, n) => {
  if (mode === 'mod') return h % n;
  const p = h / 997; let best = 0, gap = 2;
  for (let c = 0; c < n; c++) { const d = (POS[c] - p + 1) % 1; if (d < gap) { gap = d; best = c; } }
  return best;
};

export default {
  real: 'Tủ hồ sơ',
  map: [['Một ngăn tủ', 'Shard'], ['Chữ ghi trên bìa hồ sơ', 'Shard key'], ['Quy tắc chọn tủ', 'Hàm băm (hash)'], ['Khuân hồ sơ sang tủ mới', 'Rebalancing']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Hồ sơ nhiều quá, một tủ không nhét hết. Mình chia ra nhiều tủ theo số cuối của mã khách. Cần hồ sơ nào, nhìn mã là biết mở tủ nào, khỏi lục hết.',
  kid: ['Mua thêm một tủ nữa thì có phải xếp lại hết không ạ?',
    ['Chia khéo thì chỉ dời một ít sang tủ mới, phần còn lại vẫn nằm yên.', '“Đỡ mệt! Na ghét dọn phòng lắm.”'],
    ['Dùng consistent hashing thì mỗi lần thêm node chỉ dời một ít key thôi.', '“Hát-sinh hả ạ?” Đúng cách làm, nhưng Na không biết cái gì được dời. Nói về tủ và hồ sơ đi.'],
    ['Lúc nào cũng phải đổ hết ra xếp lại từ đầu, không có cách nào khác.', '“Mỗi lần mua tủ là dọn cả nhà ạ?” Chia kiểu vụng mới vậy. Có cách chỉ phải dời một ít.']],
  gaps: [
    ['Muốn đếm hết hồ sơ thì sao?', 'Phải mở tất cả các tủ rồi cộng lại, nên chậm hơn hẳn.'],
    ['Có một người nổi tiếng, ai cũng tìm hồ sơ người đó thì sao?', 'Tủ đó đông nghẹt trong khi tủ khác vắng. Phải chia riêng cho người đó.', 'Bấm “Khách nổi tiếng”.'],
    ['Thêm tủ thì phải khuân bao nhiêu ạ?', 'Chia theo phép chia lấy dư thì khuân gần hết. Xếp theo vòng tròn thì chỉ khuân một góc.', 'So “Chia dư % N” với “Vòng băm”, bấm “Thêm tủ”.'],
  ],
  when: ['Dữ liệu hoặc lượng ghi vượt sức một máy', 'Đã thử index, cache, replica mà vẫn nghẽn', 'Có khóa chia đều tự nhiên, ví dụ user_id'],
  cost: ['Query chạm nhiều shard thì chậm và khó', 'JOIN và transaction giữa các shard rất vất vả', 'Chọn sai shard key thì sửa lại cực tốn công'],
  numbers: [['% N, thêm tủ thứ 5: phải chuyển', '~80%'], ['Vòng băm có node ảo, thêm tủ thứ 5: phải chuyển', '~20%'], ['Node ảo mỗi máy', '~100–200']],
  say: 'Tôi chỉ shard khi một máy không còn ghi nổi. Tôi chọn user_id làm shard key vì query gần như luôn theo user, và dùng consistent hashing để thêm máy chỉ phải chuyển khoảng 1/N dữ liệu.',
  deep: [
    ['Chọn shard key thế nào?', 'Nhiều giá trị khác nhau, chia đều, và có mặt trong hầu hết query. Tránh ngày tháng: mọi lượt ghi hôm nay sẽ dồn vào một shard.'],
    ['Node ảo để làm gì?', 'Mỗi máy đứng ở hàng trăm điểm trên vòng thay vì một, nên tải đều hơn, và khi một máy chết thì phần của nó rải ra nhiều máy.'],
    ['Một người nổi tiếng làm nóng cả shard?', 'Đặt cache trước khóa đó, hoặc thêm hậu tố để tách khóa ra nhiều shard rồi gộp lại lúc đọc.'],
  ],
  quiz: [
    { q: 'Có 4 máy, chọn máy bằng số dư: mã khách % 4. Thêm máy thứ 5, đổi thành % 5. Chuyện gì xảy ra?', a: ['Chỉ khoảng 1/5 dữ liệu phải chuyển', 'Không dữ liệu nào phải chuyển', 'Khoảng 80% dữ liệu phải chuyển'], ok: 2, why: 'Đổi số chia thì số dư gần như đều khác. Consistent hashing xếp máy lên một vòng, máy mới chỉ nhận bớt phần của máy kế bên.' },
    { q: 'App chat, query luôn là “tin nhắn của phòng X”. Shard key nào hợp nhất?', a: ['Mã phòng chat', 'Ngày gửi tin nhắn', 'Loại tin nhắn'], ok: 0, why: 'Theo phòng thì mỗi query chỉ chạm một shard. Theo ngày thì mọi lượt ghi dồn vào shard của hôm nay.' },
    { q: 'Bảng 20 GB, query chậm vì thiếu index. Nên làm gì trước?', a: ['Chia ra 8 shard', 'Thêm index rồi đo lại', 'Chuyển hết sang NoSQL'], ok: 1, why: 'Sharding là cách cuối cùng. 20 GB còn rất nhỏ so với sức một máy.' },
  ],

  demo(k) {
    const { G, C } = k, R = 3.05, ang = p => p * Math.PI * 2 - Math.PI / 2, on = (p, r) => [Math.cos(ang(p)) * r, Math.sin(ang(p)) * r];
    k.build([[G.cyl(4.5, 4.6, .14, 64), '#e9d3ae', 0, .07, 0]]);
    // Vòng băm: 36 vạch, tô theo tủ đang giữ
    const ring = k.build([[G.torus(1.75, .05), C.navy, 0, .2, 0, { rx: Math.PI / 2 }]]), ticks = k.many(G.box(.17, .17, .17, .04), N);
    HASH.forEach((h, i) => { const [x, z] = on(h / 997, 1.75); ticks.set(i, x, .28, z, 1, -ang(h / 997)); });
    const cabs = POS.map((p, c) => {
      const parts = [[G.box(1.15, 1.2, .85, .06), COL[c], 0, .6, 0], [G.box(1.23, .08, .93, .03), C.navy, 0, .04, 0]];
      for (let y = 0; y < 3; y++) parts.push([G.box(.98, .32, .05, .02), C.white, 0, .25 + y * .37, .42], [G.box(.3, .05, .05, .02), C.steel, 0, .29 + y * .37, .46]);
      const g = k.build(parts), [x, z] = on(p, R); g.position.set(x, .14, z); g.rotation.y = x * -.12; g.visible = false; return g;
    });
    const labs = cabs.map((g, c) => k.explain(g, 'Tủ ' + 'ABCDE'[c], () => `đang giữ ${own.filter(o => o === c).length} trên ${N} hồ sơ.`, { y: 1.55 }).show(false));
    const files = k.many(G.box(.48, .085, .6, .02), N), own = Array(N).fill(0), pos = Array.from({ length: N }, () => [0, 0, 0]);
    const seat = () => { const c = [0, 0, 0, 0, 0]; return own.map(o => { const j = c[o]++, g = cabs[o].position; return [g.x + (j % 2 ? .27 : -.27), 1.42 + (j / 2 | 0) * .095, g.z]; }); };
    const put = (i, p) => { pos[i] = p; files.set(i, p[0], p[1], p[2]); };
    const heavy = k.path([[0, .5, 0], [0, 2.2, 0], [0, 1, 0]]); let hot = heavy, stream = null;

    let mode = 'mod', n = 1;
    const count = () => [0, 1, 2, 3, 4].map(c => own.filter(o => o === c).length);
    const paint = () => own.forEach((o, i) => { files.color(i, COL[o]); ticks.color(i, COL[o]); });
    const cool = () => { cabs.forEach((g, c) => { k.state(g, null); labs[c].cls(''); }); if (stream) { stream.stop(); stream = null; } };
    const load = () => {
      const c = count(), m = Math.max(...c), i = c.indexOf(m); k.stat('n', n); k.stat('max', m + ' hồ sơ', m > 20 ? 'bad' : m > 12 ? '' : 'good');
      labs.forEach((l, j) => l.y = 1.55 + Math.ceil(c[j] / 2) * .095); labs.forEach(l => { l.k = ''; }); if (m > 20) { k.state(cabs[i], 'hot'); labs[i].cls('hot'); }
    };
    const reset = () => { cool(); n = 1; own.fill(0); cabs.forEach((g, c) => { g.visible = c < n; g.scale.setScalar(1); g.position.y = .14; labs[c].show(c < n); }); ring.visible = ticks.mesh.visible = mode === 'ring'; seat().forEach((p, i) => put(i, p)); paint(); load(); k.stat('move', '–'); };
    // Đưa mọi vật về đúng trạng thái hiện tại trước khi chạy tiếp (người dùng có thể bấm dồn dập).
    const settle = () => { cool(); cabs.forEach((g, c) => { g.visible = c < n; g.scale.setScalar(1); g.position.y = .14; labs[c].show(c < n); }); seat().forEach((p, i) => put(i, p)); paint(); };
    const add = () => k.run(async () => {
      settle(); if (n === 5) { reset(); k.note('Đủ 5 tủ rồi, bắt đầu lại từ 1 tủ.'); return; }
      const c = n++, g = cabs[c]; k.stat('n', n); g.visible = true; labs[c].show(true); k.note(`Thêm tủ ${'ABCDE'[c]}. Tính lại hồ sơ nào thuộc tủ nào…`);
      const from = pos.map(p => [...p]), was = [...own]; HASH.forEach((h, i) => { own[i] = owner(mode, h, n); }); const to = seat(), moved = own.map((o, i) => o !== was[i]), m = moved.filter(Boolean).length;
      g.position.y = 2.4; await k.move(g, { y: .14 }, 520, k.ease.bounce); k.puff(g, { n: 12 });
      k.stat('move', `${m}/${N}`, n === 2 ? '' : m / N > .45 ? 'bad' : 'good');
      await k.tween(1500, t => { for (let i = 0; i < N; i++) { const a = from[i], b = to[i], q = Math.min(1, Math.max(0, t * 1.6 - (i / N) * .6)), e = q * q * (3 - 2 * q); files.set(i, a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + (moved[i] ? Math.sin(e * Math.PI) * 1.5 : 0), a[2] + (b[2] - a[2]) * e); } }, k.ease.lin);
      to.forEach((p, i) => put(i, p)); paint(); load(); const pc = Math.round(m / N * 100);
      if (n === 2) { k.note('Hai tủ thì chia đôi là phải. Thêm tủ nữa mới thấy khác.'); return; }
      k.note(mode === 'mod' ? `Chia dư: ${pc}% phải đổi tủ, lẽ ra chỉ cần ${Math.round(100 / n)}%.` : `Vòng băm: chỉ ${pc}% phải chuyển vào tủ mới.`, pc > 45 ? 'bad' : 'good');
    });
    const star = () => k.run(async () => {
      settle(); load(); const c = own[7], p = cabs[c].position; hot = k.path([[0, .4, 0], [p.x * .5, 2.6, p.z * .5], [p.x, 1.5, p.z]]); stream = k.stream(hot, { rate: 26, speed: 6, color: C.red, size: .1 });
      k.note('Một ca sĩ nổi tiếng: cả triệu người hỏi đúng một hồ sơ…'); await k.wait(700); k.state(cabs[c], 'hot'); labs[c].cls('hot'); await k.shake(cabs[c], 900, .06);
      k.note(n === 1 ? 'Một tủ chịu tất cả. Thêm tủ rồi thử lại xem có đỡ không.' : `Hot shard: tủ ${'ABCDE'[c]} cháy, tủ khác ngồi chơi.`, 'bad'); await k.wait(3500); if (n > 1) k.note('Thêm tủ không cứu được. Cần cache, hoặc tách khóa đó ra.'); cool(); load();
    });
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.25, -.1], box: [8.6, 3.6, 7.4], az: 0, pol: .86, tall: { center: [0, 1.1, .2], box: [9, 4.2, 7.6], pol: .78 } },
      stats: [['n', 'Số tủ'], ['move', 'Phải chuyển'], ['max', 'Tủ đầy nhất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['mod', 'Chia dư % N'], ['ring', 'Vòng băm']], value: 'mod' },
        { type: 'btn', id: 'add', label: 'Thêm tủ', main: true },
        { type: 'btn', id: 'star', label: 'Khách nổi tiếng' },
      ],
      hello: 'Tủ A đầy quá rồi. Bấm “Thêm tủ” vài lần, để ý cột Phải chuyển.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => { reset(); k.note(v === 'ring' ? 'Hồ sơ thuộc tủ kế tiếp trên vòng, theo chiều kim đồng hồ.' : 'Tủ = số băm chia N, lấy phần dư.'); }); } if (id === 'add') add(); if (id === 'star') star(); },
    };
  },
};
