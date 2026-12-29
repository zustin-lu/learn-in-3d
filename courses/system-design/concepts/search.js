// Inverted index: bảng từ → số trang. Tìm nhiều từ là lấy giao của các danh sách.
const WORDS = ['trà', 'sữa', 'bánh', 'cà phê', 'đá'];
const LIST = { 'trà': [3, 12, 17, 29, 34], 'sữa': [8, 12, 22, 29, 37], 'bánh': [5, 17, 26, 34], 'cà phê': [1, 8, 19, 33], 'đá': [12, 19, 25, 33] };
const Q = [['trà', 'sữa'], ['cà phê', 'đá'], ['bánh', 'trà']], N = 40;
const fmt = n => n >= 1e9 ? '1 tỉ' : n >= 1e6 ? n / 1e6 + ' triệu' : n.toLocaleString('vi');

export default {
  real: 'Cuốn sách dày',
  map: [['Từng trang sách', 'Document'], ['Bảng từ cuối sách', 'Inverted index'], ['Từ → các số trang', 'Posting list'], ['Xếp trang hợp nhất lên đầu', 'Ranking (BM25)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cuốn sách nghìn trang, tìm chữ “trà” mà đọc từng trang thì lâu lắm. Nên cuối sách có bảng ghi “trà: trang 4, 19, 52”. Mở bảng ra là biết liền.',
  kid: ['Viết cái bảng đó cũng lâu mà ạ?',
    ['Lâu, nhưng chỉ phải viết một lần. Sau đó cả nghìn người tìm đều nhanh.', '“Mệt một lần, sướng nghìn lần!”'],
    ['Đúng, indexing tốn công lúc ghi nhưng đổi lại query cực kỳ nhanh chóng.', '“In-đếch là gì ạ?” Đúng, mà chưa rõ lợi ở đâu. Nói viết một lần, nghìn người dùng đi.'],
    ['Không lâu đâu, cái bảng tự hiện ra trên giấy, không ai phải viết gì cả.', '“Giấy phép thuật ạ?” Không. Phải có máy đọc hết sách một lần để viết bảng.']],
  gaps: [
    ['Sửa một trang thì bảng có đúng nữa không?', 'Phải sửa cả bảng. Trong lúc chưa sửa kịp thì tìm ra kết quả hơi cũ.', 'Bấm “Sửa một trang”.'],
    ['Tìm “trà sữa” có hai chữ thì sao?', 'Tra từng chữ, rồi lấy những trang có cả hai.', 'Chọn “Có bảng tra”, bấm “Tìm từ khóa”.'],
    ['Ra một trăm trang thì xem trang nào trước?', 'Trang nào nhắc nhiều, mà chữ đó lại hiếm ở trang khác, thì xếp lên đầu.'],
  ],
  when: ['Tìm chữ trong tên, mô tả, bài viết', 'Cần gõ sai vẫn ra, gợi ý, lọc theo nhóm', "LIKE '%từ khóa%' bắt đầu quét cả bảng"],
  cost: ['Thêm một hệ thống phải nuôi và đồng bộ', 'Dữ liệu mới hiện ra trễ khoảng một giây', 'Tốn ổ đĩa và RAM cho bảng từ'],
  numbers: [['Dữ liệu mới tìm ra sau', '~1 giây'], ['Thời gian mỗi lần tìm', '~10–100 ms']],
  say: 'Tôi giữ PostgreSQL làm nguồn chính, đẩy thay đổi qua queue sang Elasticsearch. Tìm kiếm đọc từ inverted index, chấp nhận trễ khoảng một giây.',
  deep: [
    ["Sao LIKE '%trà%' chậm?", 'Dấu % ở đầu khiến B-tree không dùng được, database phải đọc từng dòng. LIKE bắt đầu bằng chữ (trà%) thì vẫn dùng index được.'],
    ['Đồng bộ database với search thế nào?', 'Ghi vào database rồi phát event qua outbox hoặc CDC, consumer cập nhật search. Đừng ghi hai nơi trong một request vì có thể lệch.'],
    ['Kết quả xếp hạng ra sao?', 'BM25: từ hiếm có điểm cao hơn, xuất hiện nhiều trong bài ngắn thì cao hơn. Sau đó trộn thêm lượt mua, độ mới, khoảng cách.'],
  ],
  quiz: [
    { q: 'Tìm “trà sữa” bằng inverted index, máy làm gì?', a: ['Đọc hết mọi bài rồi lọc', 'Lấy hai danh sách rồi tìm phần chung', 'Sắp xếp lại toàn bộ bài viết'], ok: 1, why: 'Mỗi từ có sẵn danh sách bài chứa nó. Phần chung là bài có cả hai từ.' },
    { q: 'Vì sao không nên lấy Elasticsearch làm nơi lưu chính?', a: ['Vì nó lưu chữ được mà không lưu được số', 'Vì nó tối ưu tìm kiếm, không lo transaction', 'Vì nó không chạy nhiều máy được'], ok: 1, why: 'Giữ database làm nguồn đúng. Index hỏng thì dựng lại được từ database.' },
    { q: 'Bảng 5.000 sản phẩm, chỉ cần tìm theo tên. Bắt đầu bằng gì?', a: ['Full-text search có sẵn của PostgreSQL', 'Cụm Elasticsearch 5 máy cho dư sức', 'Tự viết một máy tìm kiếm riêng'], ok: 0, why: 'Dữ liệu nhỏ thì công cụ có sẵn là đủ. Thêm hệ thống khi thật sự cần.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, at = [];
    k.platform(11.6, 6.6, '#e9d3ae', .14);
    // 40 trang sách dựng thành 4 hàng
    const line = (y, w, x = 0) => [G.plane(w, .035), '#c3cdc6', x, y, .027];
    const pages = k.many(() => [[G.box(.46, .62, .05, .02), '#ffffff', 0, .31, 0], [G.plane(.3, .05), '#6b7a72', 0, .52, .027], line(.42, .34), line(.35, .34), line(.28, .34), line(.21, .24, -.05), line(.14, .3, -.02)], N, { name: 'page' });
    for (let r = 0; r < 4; r++) { k.build([[G.box(5.9, .14 + r * .42, .56, .04), r % 2 ? '#c98f58' : C.wood, 0, (.14 + r * .42) / 2, 0]]).position.set(-2.5, Y, .85 - r * .58); for (let c = 0; c < 10; c++) at.push([-5.08 + c * .573, Y + .14 + r * .42, .85 - r * .58]); }
    at.forEach((p, i) => pages.set(i, ...p));
    const anchor = k.group(); anchor.position.set(-2.5, 0, 0); k.explain(anchor, `${N} trang sách`, 'mỗi trang là một document: một món hàng, một bài viết.', { y: 3, z: -.9 });
    // Bảng tra từ
    const board = k.build([[G.box(3.9, 3, .14, .06), C.navy, 0, 1.75, 0], [G.box(4.06, .12, .3, .04), C.wood, 0, .22, .04], [G.box(4.06, .12, .2, .04), C.wood, 0, 3.28, 0], [G.box(.12, 3.1, .2, .04), C.wood, -2, 1.75, 0], [G.box(.12, 3.1, .2, .04), C.wood, 2, 1.75, 0], [G.box(.14, .3, .7, .04), C.woodDark, -1.6, .15, 0], [G.box(.14, .3, .7, .04), C.woodDark, 1.6, .15, 0]]);
    board.position.set(3.45, Y, -.7); board.rotation.y = -.12;
    const rows = WORDS.map((w, i) => { const a = k.sign(w, 1.05, .44, { bg: C.yellow }), b = k.sign(LIST[w].join('  '), 2.45, .44, { bg: '#fff6df', size: .24 }); a.position.set(-1.3, 2.86 - i * .55, .09); b.position.set(.56, 2.86 - i * .55, .09); board.add(a, b); return [a, b]; });
    const boardL = k.explain(board, 'Bảng tra từ', () => idx ? 'viết sẵn: từ nào nằm ở những trang nào.' : 'chưa có. Muốn tìm phải lật từng trang.', { y: 3.65 });
    const seeker = k.person(C.blue, { hair: '#7a4b2a' }), home = [-.2, Y, 1.7]; const say = k.label(seeker, '', { y: -.1, z: 1.05, tone: 'yel' });
    const cam = k.mesh(G.box(.56, .74, .14, .04), '#fff', { emissive: '#e8b95a', glow: 1.5, opacity: .45 }); cam.visible = false;
    const nums = Array.from({ length: 2 }, () => { const s = k.sign('0', .5, .4, { bg: C.mint }); s.visible = false; return s; });

    let idx = false, qi = 0, docs = 1e6;
    const cost = () => { k.stat('big', idx ? '~20 ms' : docs >= 1e9 ? '~nhiều giờ' : `~${fmt(Math.max(.1, docs / 1e5))} giây`, idx ? 'good' : 'bad'); };
    const reset = () => { seeker.position.set(...home); seeker.rotation.y = Math.PI; cam.visible = false; nums.forEach(n => { n.visible = false; }); at.forEach((p, i) => pages.set(i, ...p).color(i, '#ffffff')); rows.forEach(([a, b], i) => { a.set(WORDS[i]); b.set(LIST[WORDS[i]].join('  ')); }); k.state(board, idx ? null : 'ghost'); rows.flat().forEach(s => { s.visible = idx; }); boardL.text(idx ? 'Bảng tra từ' : 'Chưa có bảng tra'); say.text(`Tìm “${Q[qi].join(' ')}”`).cls('yel'); k.stat('read', 0); k.stat('hit', '–'); cost(); };
    const lift = p => { pages.set(p - 1, at[p - 1][0], at[p - 1][1] + .3, at[p - 1][2], 1.25).color(p - 1, C.mint); k.puff([at[p - 1][0], at[p - 1][1] + .8, at[p - 1][2]], { n: 8, color: [C.mint, C.yellow] }); };
    const find = () => k.run(async () => {
      reset(); const [a, b] = Q[qi], both = LIST[a].filter(x => LIST[b].includes(x));
      if (!idx) {
        k.note('Không có bảng tra: lật từng trang, đọc từng chữ.'); cam.visible = true; let last = -1;
        await k.tween(5200, t => { const i = Math.min(N - 1, Math.floor(t * N)); if (i === last) return; for (let j = last + 1; j <= i; j++) if (both.includes(j + 1)) lift(j + 1); else pages.color(j, '#d9c9a8'); last = i; cam.position.set(at[i][0], at[i][1] + .32, at[i][2] + .02); k.stat('read', i + 1); }, k.ease.lin);
        cam.visible = false; k.stat('read', N, 'bad'); k.stat('hit', 'trang ' + both.join(', '), 'good'); say.text('Mỏi mắt quá'); k.note(`Đọc hết ${N} trang mới dám chắc. ${fmt(docs)} trang thì khách bỏ đi rồi.`, 'bad'); return;
      }
      k.note(`Tra bảng: “${a}” có ở đâu, “${b}” có ở đâu?`); seeker.rotation.y = 2.2; await k.move(seeker, { x: .9, z: 1.7 }, 700); seeker.rotation.y = Math.PI - .9;
      for (const w of [a, b]) { const r = rows[WORDS.indexOf(w)]; r[0].set(w, C.mint); await k.wait(260); r[1].set(LIST[w].map(x => both.includes(x) ? `[${x}]` : x).join('  '), '#c9f7e6'); await k.wait(500); }
      k.note(`Lấy phần chung của hai danh sách: trang ${both.join(' và ')}.`); await k.wait(500);
      await Promise.all(both.map(async (p, i) => { const s = nums[i]; s.set(p); s.visible = true; s.position.set(3.2 + i * .6, 2.4, -.2); await k.hop(s, { x: at[p - 1][0], y: at[p - 1][1] + 1.25, z: at[p - 1][2] + .1 }, 1, 900, i * 120); lift(p); }));
      k.stat('read', both.length, 'good'); k.stat('hit', 'trang ' + both.join(', '), 'good'); say.text('Ra ngay!').cls('good'); k.note('Không mở trang nào thừa. Bảng tra đã viết sẵn từ lúc nhập sách.', 'good');
    });
    const add = () => k.run(async () => {
      reset(); say.text('Có trang mới'); const p = N; k.note(`Trang ${p} vừa sửa, có thêm từ “bánh”.`); pages.color(p - 1, C.yellow); k.puff([at[p - 1][0], at[p - 1][1] + .8, at[p - 1][2]], { color: C.yellow }); await k.wait(700);
      if (!idx) { k.note('Không có bảng tra thì ghi xong là xong. Cái khổ nằm ở lúc tìm.'); return; }
      const s = nums[0]; s.set(p, C.yellow); s.visible = true; s.position.set(at[p - 1][0], at[p - 1][1] + 1, at[p - 1][2] + .1); k.note('Tách trang thành từng từ, rồi ghi số trang vào dòng của từ đó.');
      await k.hop(s, { x: 4.2, y: 1.95, z: -.35 }, 1.4, 1100); s.visible = false; rows[2][1].set([...LIST['bánh'], p].join('  '), C.yellow); k.stat('hit', 'thêm trang ' + p); k.note('Ghi chậm hơn và tìm thấy trễ một nhịp. Đổi lại tìm rất nhanh.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.5, .1], box: [11.2, 3.9, 5.6], az: .1, pol: 1.08, tall: { box: [10.9, 4, 5], az: 0, pol: .98 } },
      stats: [['read', 'Trang phải mở'], ['hit', 'Tìm thấy'], ['big', 'Nếu kho thật']],
      controls: [
        { type: 'seg', id: 'mode', options: [['scan', 'Đọc hết'], ['idx', 'Có bảng tra']], value: 'scan' },
        { type: 'btn', id: 'go', label: 'Tìm từ khóa', main: true },
        { type: 'btn', id: 'add', label: 'Sửa một trang' },
        { type: 'range', id: 'n', label: 'Kho có', min: 5, max: 9, value: 6, format: v => fmt(10 ** v) + ' trang' },
      ],
      hello: 'Bấm “Tìm từ khóa”, rồi bật bảng tra và tìm lại.',
      on(id, v) { if (id === 'mode') { idx = v === 'idx'; k.run(async () => reset()); k.note(idx ? 'Bảng tra viết sẵn từ nào ở trang nào. Tìm lại xem.' : 'Không có gì chuẩn bị trước, tìm tới đâu đọc tới đó.'); } if (id === 'n') { docs = 10 ** v; cost(); } if (id === 'go') { find(); qi = (qi + 1) % Q.length; } if (id === 'add') add(); },
      tick(dt, t) { seeker.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
