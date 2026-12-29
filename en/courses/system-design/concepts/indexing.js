// MẪU CHUẨN cho mọi file khái niệm: nội dung ngắn + một mô hình 3D bấm được.
const COLORS = ['#ff6b57', '#ffcf33', '#2bd9a2', '#86c8ff', '#9a7bff', '#ff9dbb', '#ff9838'];
const fmt = n => n >= 1e6 ? (n / 1e6).toLocaleString('en') + ' triệu' : Math.round(n).toLocaleString('en');

export default {
  real: 'Thư viện',
  map: [['Cuốn sách', 'Một dòng dữ liệu'], ['Tủ thẻ mục lục', 'Index'], ['Đi dọc từng kệ', 'Full table scan'], ['Số kệ ghi trên thẻ', 'Con trỏ tới dòng']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Thư viện có cả nghìn cuốn, tìm từng kệ thì mất cả ngày. Nên có một tủ thẻ xếp theo tên. Tra thẻ, thẻ ghi kệ số mấy, mình đi thẳng tới đó.',
  kid: ['Tra thẻ cũng phải tìm, sao lại nhanh hơn ạ?',
    ['Vì thẻ xếp theo thứ tự. Mở ra giữa là biết phải tìm nửa trước hay nửa sau.', '“Giống Na tra từ điển!”'],
    ['Vì index là B-tree nên chỉ tốn O(log n), khỏi phải full scan cả bảng.', '“Bi-tri là bạn nào ạ?” Đúng, nhưng Na chưa hiểu vì sao nhanh. Thử kể cách lật từ điển.'],
    ['Vì tủ thẻ làm bằng gỗ nhẹ, kéo ra đẩy vào nhanh hơn nhiều so với kệ sách.', '“Vậy làm kệ sách bằng gỗ nhẹ là được ạ?” Không. Nhanh là nhờ thẻ được xếp thứ tự.']],
  gaps: [
    ['Mua thêm sách mới thì sao ạ?', 'Phải viết thêm thẻ và chèn đúng chỗ, nên cất sách chậm hơn một chút.', 'Chọn “Có index”, bấm “Thêm sách mới”.'],
    ['Làm thật nhiều tủ thẻ có tốt hơn không?', 'Không. Mỗi cuốn mới lại phải viết thẻ cho mọi tủ. Chỉ làm tủ cho cách tìm hay dùng.'],
    ['Thẻ xếp theo tên, mà bé chỉ nhớ màu bìa thì sao?', 'Thẻ đó thành vô ích, lại phải lục từng kệ. Muốn tìm theo màu thì phải có tủ thẻ theo màu.', 'Chọn “Không index”, bấm “Tìm sách”.'],
  ],
  when: ['Cột hay nằm trong WHERE, JOIN, ORDER BY', 'Bảng lớn, đọc nhiều hơn ghi', 'Câu query chậm, EXPLAIN báo quét cả bảng'],
  cost: ['Mỗi lần ghi phải cập nhật thêm index', 'Tốn thêm ổ đĩa và RAM', 'Cột ít giá trị (nam/nữ) thì index gần như vô ích'],
  numbers: [['Quét 1 triệu dòng', '1 triệu lần so'], ['Tìm qua B-tree', '3–4 lần đọc']],
  say: 'Query này lọc theo email trên bảng 10 triệu dòng, nên tôi thêm index cho cột email. Đọc từ vài giây còn vài mili giây, đổi lại ghi chậm hơn một chút.',
  deep: [
    ['B-tree hay hash index?', 'B-tree tìm được cả khoảng (>, <, BETWEEN) và sắp xếp. Hash chỉ tìm bằng đúng. Mặc định chọn B-tree.'],
    ['Index nhiều cột thì xếp thứ tự sao?', 'Cột lọc bằng đúng đứng trước, cột lọc khoảng hoặc sắp xếp đứng sau. Index (a, b) thường không giúp query chỉ lọc b, trừ khi a rất ít giá trị (skip scan).'],
    ['Có index rồi sao vẫn chậm?', 'Query dùng hàm trên cột, LIKE bắt đầu bằng %, hoặc trả về quá nhiều dòng nên database chọn quét bảng.'],
  ],
  quiz: [
    { q: 'Bảng log ghi 50.000 dòng/giây, gần như không ai đọc. Có nên thêm 6 index?', a: ['Không, vì mỗi lần ghi sẽ chậm đi', 'Có, vì mỗi lần ghi sẽ nhanh lên', 'Có, vì bảng rất lớn'], ok: 0, why: 'Index giúp đọc nhưng làm chậm ghi. Bảng ghi nhiều, đọc ít thì giữ index tối thiểu.' },
    { q: 'Index (city, age). Query nào dùng tốt nhất?', a: ['WHERE age > 20 AND age < 30', "WHERE city = 'Huế' AND age > 20", 'ORDER BY age, city'], ok: 1, why: 'Index nhiều cột dùng từ trái sang, nên lọc city trước rồi tới age là hợp nhất.' },
    { q: 'Không có index, tìm 1 email trong 1 triệu dòng, database làm gì?', a: ['Đoán vị trí của dòng', 'Báo lỗi thiếu index', 'Đọc lần lượt cả bảng'], ok: 2, why: 'Đó là full table scan, giống đi dọc hết các kệ sách.' },
  ],

  demo(k) {
    const { G, C } = k, ROWS = 3, PER = 24, N = ROWS * PER * 2, target = 101;
    k.platform(11.6, 6.2, '#e9d3ae', .14);
    // Hai kệ sách
    const at = [];
    for (let s = 0; s < 2; s++) {
      const x0 = -2.55 + s * 4.5, parts = [[G.box(4.2, 2.9, .1, .03), C.woodDark, x0, 1.55, -1.72], [G.box(.12, 2.95, .72, .03), C.wood, x0 - 2.1, 1.55, -1.4], [G.box(.12, 2.95, .72, .03), C.wood, x0 + 2.1, 1.55, -1.4]];
      for (let r = 0; r <= ROWS; r++) parts.push([G.box(4.3, .1, .74, .03), C.wood, x0, .2 + r * .92, -1.4]);
      k.build(parts);
      const sg = k.sign(s ? 'Kệ 2' : 'Kệ 1', 1.5, .34, { bg: C.navy, fg: '#fff' }); sg.position.set(x0, 3.22, -1.3);
      for (let r = ROWS - 1; r >= 0; r--) for (let i = 0; i < PER; i++) at.push([x0 - 1.93 + i * .168, .26 + r * .92, -1.3]);
    }
    const books = k.many(G.box(.14, .66, .46, .02), N);
    at.forEach((p, i) => books.set(i, p[0], p[1] + .33, p[2]).color(i, COLORS[(i * 5 + (i >> 3)) % 7]));
    // Tủ thẻ mục lục
    const cab = [[G.box(1.5, 1.5, .8, .06), C.wood, 4.35, .9, 1.1]];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) cab.push([G.box(.42, .28, .05, .02), '#fff1cf', 3.88 + x * .47, .42 + y * .34, 1.52], [G.sph(.03, 8), C.dark, 3.88 + x * .47, .42 + y * .34, 1.56]);
    const cabinet = k.build(cab), drawer = k.build([[G.box(.42, .28, .6, .02), '#ffcf33', 0, 0, 0], [G.sph(.04, 8), C.dark, 0, 0, .32]]);
    drawer.position.set(4.35, 1.1, 1.24);
    const cabL = k.explain(cabinet, 'Tủ mục lục', () => mode === 'scan' ? 'chưa có, nên phải đi dọc từng kệ.' : 'mỗi thẻ ghi sách nằm ở kệ nào, xếp sẵn theo thứ tự.', { x: 4.35, y: 1.75, z: 1.1 });
    const lib = k.person('#2f63f0', { hair: '#6b4a3a' }), home = [-4.6, .14, 1.6];
    const ray = k.mesh(G.box(.2, .8, .56, .04), '#fff', { emissive: '#ffcf33', glow: 1.6, opacity: .55 }); ray.visible = false;
    const book = k.mesh(G.box(.14, .66, .46, .02), '#ff4a36', { emissive: '#ff4a36', glow: .3 }); book.visible = false;
    const card = k.sign('Kệ 2\nô 101', .9, .5, { bg: '#fff6df', fg: C.navy }); card.visible = false;
    const say = k.label(lib, 'Tìm “Hệ thống”', { y: 1.5 });

    let mode = 'scan', rows = 1e6;
    const cost = () => mode === 'scan' ? rows : Math.max(3, Math.ceil(Math.log(rows) / Math.log(200)) + 1);
    const show = () => { k.stat('n', fmt(cost()), mode === 'scan' ? 'bad' : 'good'); k.stat('ms', mode === 'scan' ? fmt(Math.max(1, rows / 1000)) + ' ms' : '< 1 ms', mode === 'scan' ? 'bad' : 'good'); };
    const reset = () => {
      lib.position.set(...home); lib.rotation.y = 0; drawer.position.z = 1.24; ray.visible = card.visible = book.visible = false;
      const p = at[target]; books.set(target, p[0], p[1] + .33, p[2]); say.text('Tìm “Hệ thống”'); k.stat('seen', 0);
    };
    const walk = (x, z, ms) => { const p = lib.position; lib.rotation.y = Math.atan2(x - p.x, z - p.z); return k.move(lib, { x, z }, ms); };
    const grab = async () => {
      const p = at[target]; books.hide(target); book.visible = true; book.position.set(p[0], p[1] + .33, p[2]); book.rotation.set(0, 0, 0);
      await k.hop(book, { x: lib.position.x, y: 1.75, z: lib.position.z + .1 }, .5, 700); lib.rotation.y = 0; say.text('Thấy rồi!'); k.puff([lib.position.x, 1.9, lib.position.z], { color: [C.yellow, C.mint], n: 14 });
    };
    const find = () => k.run(async () => {
      reset(); show();
      if (mode === 'scan') {
        k.note('Không có mục lục: phải xem từng cuốn, từ kệ đầu tiên.');
        await walk(-4.5, -.4, 700); lib.rotation.y = Math.PI; ray.visible = true; say.text('Phải cuốn này không?');
        await k.tween(5200, t => {
          const i = Math.min(target, Math.floor(t * (target + 1))), p = at[i];
          ray.position.set(p[0], p[1] + .33, p[2]); lib.position.x += (p[0] - lib.position.x) * .12; k.stat('seen', i + 1);
        }, k.ease.lin);
        ray.visible = false; await grab();
        k.note(`Xem ${target + 1} cuốn mới thấy. Bảng ${fmt(rows)} dòng thì xem gần hết ${fmt(rows)} dòng.`, 'bad');
      } else {
        k.note('Có mục lục: mở đúng ngăn, đọc thẻ, đi thẳng tới kệ.');
        await walk(4.35, 2.35, 900); lib.rotation.y = Math.PI; await k.move(drawer, { z: 1.62 }, 300); k.stat('seen', 1);
        card.visible = true; card.position.set(4.35, 1.4, 1.75); await k.move(card, { y: 2.6 }, 450, k.ease.back); k.stat('seen', 2); await k.wait(650);
        const p = at[target]; card.visible = false; say.text('Kệ 2, ô 101'); k.move(drawer, { z: 1.24 }, 300);
        await walk(p[0], -.4, 900); lib.rotation.y = Math.PI; ray.visible = true; ray.position.set(p[0], p[1] + .33, p[2]); k.stat('seen', 3); await k.wait(300); ray.visible = false; await grab();
        k.note(`Chỉ 3 lần xem. Bảng lớn gấp 100 lần cũng chỉ thêm 1 lần.`, 'good');
      }
    });
    const add = () => k.run(async () => {
      reset(); say.text('Sách mới về!'); k.note('Thêm sách: phải xếp lên kệ…');
      const p = at[target]; books.hide(target); book.visible = true; book.position.set(home[0], 1.8, home[2]);
      await k.hop(book, { x: p[0], y: p[1] + .33, z: p[2] }, 1.4, 1000); books.set(target, p[0], p[1] + .33, p[2]); book.visible = false;
      if (mode === 'index') { k.note('…và viết thêm thẻ mục lục. Ghi giờ tốn hai việc.', 'bad'); await k.move(drawer, { z: 1.62 }, 300); card.visible = true; card.position.set(home[0], 1.8, home[2]); await k.hop(card, { x: 4.35, y: 1.3, z: 1.7 }, 1.6, 1100); card.visible = false; await k.move(drawer, { z: 1.24 }, 300); k.note('Index làm đọc nhanh, nhưng mỗi lần ghi tốn thêm một bước.'); } else k.note('Không có index thì ghi chỉ một bước, rất nhanh.', 'good');
    });
    const setMode = m => { mode = m; k.state(cabinet, m === 'scan' ? 'ghost' : null); drawer.visible = m !== 'scan'; cabL.text(m === 'scan' ? 'Chưa có mục lục' : 'Tủ mục lục'); k.run(async () => { reset(); show(); }); };
    setMode('scan');

    return {
      fit: { center: [0, 1.5, 0], box: [11.6, 3.6, 6], az: .28, pol: 1.12, tall: { box: [10.6, 3.4, 4], az: .12, pol: 1.05 } },
      stats: [['seen', 'Lần xem'], ['n', 'Nếu bảng thật'], ['ms', 'Ước lượng']],
      controls: [
        { type: 'seg', id: 'mode', options: [['scan', 'Không index'], ['index', 'Có index']], value: 'scan' },
        { type: 'btn', id: 'find', label: 'Tìm sách', main: true },
        { type: 'btn', id: 'add', label: 'Thêm sách mới' },
        { type: 'range', id: 'rows', label: 'Số dòng', min: 3, max: 8, step: 1, value: 6, format: v => fmt(10 ** v) },
      ],
      hello: 'Bấm “Tìm sách”, rồi bật index và tìm lại.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'index' ? 'Có mục lục rồi. Tìm lại, để ý số trang phải lật.' : 'Không có mục lục, phải lật từng cuốn.'); } if (id === 'find') find(); if (id === 'add') add(); if (id === 'rows') { rows = 10 ** v; show(); } },
      tick(dt, t) { lib.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
