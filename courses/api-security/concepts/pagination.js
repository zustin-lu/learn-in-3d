export default {
  real: 'Kho biên nhận',
  map: [['Đưa từng xấp 20 tờ', 'Cỡ trang (limit)'], ['Kẹp sách ở tờ vừa đọc', 'Cursor: dấu của bản ghi cuối'], ['Đếm lại từ tờ đầu tiên', 'OFFSET: đi qua rồi bỏ'], ['Tờ mới chen lên đầu chồng', 'Bản ghi mới làm lệch trang']],
  plain: 'Kho có rất nhiều tờ giấy. Bê hết một lần thì gãy xe. Cô đưa bé từng xấp nhỏ, rồi kẹp cái nơ vào chỗ vừa đọc tới. Lần sau cô mở đúng chỗ có nơ, khỏi đếm lại từ đầu.',
  kid: ['Sao cô không nhớ là đã đưa mấy tờ rồi đếm tiếp ạ?',
    ['Vì có tờ mới chen lên đầu là đếm lệch ngay. Nơ kẹp vào tờ thì không lệch.', '“Nơ đi theo tờ giấy luôn!”'],
    ['Vì offset bị trôi khi có bản ghi mới, còn cursor thì bám vào bản ghi cuối.', '“Ọp-xét gì ạ?” Đúng, nhưng bé chưa hiểu. Nói tới cái nơ kẹp vào tờ giấy là đủ.'],
    ['Vì cô đếm hay bị nhầm lắm. Kẹp nơ vào thì cô khỏi phải đếm cho mệt đầu.', '“Vậy ai đếm giỏi thì khỏi kẹp ạ?” Không. Đếm đúng vẫn lệch, vì chồng giấy vừa có thêm tờ mới.']],
  gaps: [
    ['Kẹp nơ rồi thì nhảy thẳng tới xấp thứ 100 được không ạ?', 'Không. Phải lật lần lượt từng xấp. Muốn xem chỗ xa thì hỏi theo ngày cho nhanh.'],
    ['Lỡ tờ đang kẹp nơ bị rút đi thì sao?', 'Nơ có ghi số của tờ đó, nên vẫn biết đọc tiếp từ tờ đứng ngay sau.', 'Chọn “Kẹp sách”, bấm “Lấy biên nhận”, “Rút một tờ” rồi lấy tiếp.'],
    ['Khách đòi một lần cả nghìn tờ thì sao ạ?', 'Cô đặt sẵn mức nhiều nhất cho một xấp. Xin hơn cũng chỉ đưa tới mức đó.', 'Chọn “Đưa hết”, bấm “Lấy biên nhận” xem xe đẩy.'],
  ],
  when: ['Danh sách dài và còn dài thêm: biên nhận, nhật ký', 'Màn hình cuộn mãi, hoặc đối tác kéo dữ liệu về', 'Danh sách có người thêm bớt liên tục'],
  cost: ['Không nhảy thẳng tới trang 50, khó có tổng số trang', 'Cần thứ tự cố định và index khớp đúng thứ tự đó', 'Đổi cách lọc hay sắp xếp là phải đọc lại từ đầu'],
  numbers: [['Một xấp', '20 tờ'], ['Trần hay đặt cho một xấp', '100 tờ'], ['Đếm từ đầu, xấp 250', 'lật 5.000 tờ']],
  say: 'Danh sách dài thì luôn trả theo trang và có trần cỡ trang. Tôi dùng cursor: lấy các dòng đứng sau cặp (ngày tạo, id) của dòng cuối, có index nên trang nào cũng nhanh như nhau, có dòng mới cũng không trùng. Đổi lại không nhảy trang được. Bảng nhỏ trong trang quản trị thì offset vẫn ổn.',
  deep: [
    ['Đã có index, sao offset lớn vẫn chậm?', 'OFFSET 100000 nghĩa là kho vẫn đi qua 100.000 mục rồi vứt đi, index chỉ giúp khỏi sắp xếp lại. Cách kẹp sách (keyset) dùng điều kiện so sánh nên nhảy thẳng tới chỗ cần, chi phí gần như chỉ còn cỡ trang.'],
    ['Cursor nên chứa gì, có phải giấu đi không?', 'Chứa giá trị của các cột sắp xếp, cộng một cột duy nhất như id để phân thứ tự khi trùng giờ. Gói thành một chuỗi mờ để sau này đổi ruột mà không gãy ai. Cursor không phải giấy phép: quyền vẫn kiểm ở từng lần gọi, và nội dung của nó vẫn phải soát.'],
    ['Dùng cursor rồi có còn trùng hay sót không?', 'Còn, nếu cột sắp xếp bị sửa: xếp theo updated_at thì một dòng có thể nhảy qua trang khác. Hai dòng ghi cùng lúc mà lưu xong lệch thứ tự cũng có thể sót. Cần đủ tuyệt đối thì đọc lùi lại một khoảng rồi lọc trùng theo id.'],
  ],
  quiz: [
    { q: 'Đối tác kéo 2 triệu biên nhận, trang càng sâu càng chậm rồi quá giờ. Lý do hay gặp nhất?', a: ['OFFSET phải đi qua mọi dòng phía trước', 'Trang sau chứa nhiều dòng hơn trang trước', 'Đường truyền yếu dần vì đã tải quá lâu'], ok: 0, why: 'Trang 50.000 với 20 dòng là đi qua gần 1 triệu dòng rồi bỏ. Cỡ trang không đổi nên lượng chở như nhau, và đường truyền không tự chậm dần theo số trang.' },
    { q: 'Xếp theo ngày tạo, nhiều tờ trùng đúng một giây. Cursor chỉ giữ ngày tạo thì sao?', a: ['Không sao, kho tự nhớ thứ tự các tờ', 'Chậm hơn một chút nhưng vẫn đủ tờ', 'Có thể sót hoặc lặp tờ ở mép trang'], ok: 2, why: 'Các tờ trùng giờ bị cắt ngang ở mép trang: so “nhỏ hơn” thì sót, so “nhỏ hơn hoặc bằng” thì lặp. Kho không hứa thứ tự cho các dòng bằng nhau. Thêm id vào thứ tự và vào cursor là xong.' },
    { q: 'Trang quản trị có 300 dãy tủ, nhân viên hay bấm thẳng tới trang 7. Chọn gì?', a: ['Cursor, vì lúc nào cũng nhanh hơn', 'Offset, vì bảng nhỏ và cần nhảy trang', 'Trả hết 300 dãy cùng mọi chi tiết'], ok: 1, why: 'Bảng nhỏ thì đếm lại từ đầu chẳng đáng là bao, mà lại nhảy trang được. Cursor không nhảy thẳng tới trang 7. Trả hết thì hôm nay còn chạy, nhưng số tủ cứ tăng mà không có trần.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, D = .086, X0 = -4.5, N = 100, P = 20, MAX = 108, TZ = -.5, CY = Y + .34, CART = [2.55, 1.75];
    k.platform(11.2, 6, '#e6dabf', Y);
    // Vách ngăn kéo phía sau: phần còn lại của kho
    const wall = [[G.box(10.2, 2.7, .7, .06), C.woodDark, 0, 1.35, 0]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) wall.push([G.box(1.32, .66, .08, .03), C.wood, -4.2 + c * 1.4, .5 + r * .78, .36], [G.box(.4, .1, .05, .02), C.paper, -4.2 + c * 1.4, .52 + r * .78, .41]);
    const shelf = k.build(wall); shelf.position.set(0, Y, -2.3);
    [['Kho 5.000 biên nhận', 4.6, 0, C.navy, C.white], ['Mới nhất', 1.9, -4.1, C.orange, C.navy], ['Cũ hơn', 1.9, 4.1, C.wood, C.navy]].forEach(([t, w, x, bg, fg]) => { const s = k.sign(t, w, .58, { bg, fg }); shelf.add(s); s.position.set(x, 3.04, .2); });
    // Khay đang mở: 100 tờ mới nhất, xếp từ trái sang phải
    const tray = k.build([[G.box(9.7, .3, 1.15, .05), C.blue, 0, .15, 0], [G.box(9.7, .5, .06, .02), C.blue, 0, .25, .58], [G.box(.1, .75, 1.15, .03), C.navy, -4.83, .37, 0], [G.box(.1, .75, 1.15, .03), C.navy, 4.83, .37, 0]]); tray.position.set(0, Y, TZ);
    const cards = k.many(new THREE.BoxGeometry(.055, .85, .92).translate(0, .42, 0), MAX, { color: C.paper });
    // Thủ kho đứng sau khay
    const step = k.build([[G.box(9.7, .4, .5, .04), C.steel, 0, .2, 0]]); step.position.set(0, Y, -1.55);
    const man = k.person(C.mint, { hat: 'cap', hatColor: C.blue }), MX = X0 - .1; man.position.set(MX, Y + .4, -1.45);
    // Vạch đếm (offset) hoặc kẹp sách (cursor)
    const flag = k.build([[G.box(.07, 1.75, .07, .02), C.navy, 0, .87, 0]]), tag = k.sign('', 1.6, .56); flag.add(tag); tag.position.set(.84, 1.66, .02);
    // Tờ phiếu xin và xe đẩy của kế toán
    const ask = k.group(k.build([[G.box(2.9, 1.3, .08, .06), C.woodDark, 0, .85, -.05], [G.box(.12, .5, .4, .03), C.woodDark, -1, .2, -.1], [G.box(.12, .5, .4, .03), C.woodDark, 1, .2, -.1]])); ask.position.set(-3.2, Y, 1.75); ask.rotation.x = -.12;
    const want = k.sign('', 2.7, 1.12, { bg: C.paper }); ask.add(want); want.position.set(0, .85, .01);
    const cart = k.build(() => { const p = [[G.box(1.9, .12, 1.2, .04), C.yellow, 0, .36, 0], [G.box(.08, 1.1, .08, .02), C.steel, .95, .85, .5], [G.box(.08, 1.1, .08, .02), C.steel, .95, .85, -.5], [G.box(.1, .1, 1.1, .03), C.navy, .95, 1.4, 0]]; for (const x of [-.65, .65]) for (const z of [-.5, .5]) p.push([G.cyl(.17, .17, .1, 18), C.dark, x, .17, z, { rx: Math.PI / 2 }]); return p; }); cart.position.set(CART[0], Y, CART[1]);
    const acc = k.person(C.purple, { hair: '#5a3a2a' }); acc.position.set(CART[0] + 1.75, Y, CART[1]); acc.rotation.y = -Math.PI / 2 + .5;
    const stack = [[G.box(.95, .2, .66, .02), C.paper, 0, .1, 0], [G.box(.16, .21, .67, .01), C.mint, 0, .1, 0]], xap = k.many(stack, 5), fly = k.build(stack); fly.visible = false;
    const HEAP = 150, heap = k.many(new THREE.BoxGeometry(.6, .05, .44), HEAP), spot = Array.from({ length: HEAP }, (_, i) => { const h = i / HEAP, r = (1 - h) * 1.05 + .08, a = i * 2.4; return [CART[0] + Math.cos(a) * r * (.35 + (i * 37 % 65) / 100), Y + .45 + h * 2.1 * (.75 + (i * 53 % 25) / 100), CART[1] + Math.sin(a) * r * .75 * (.35 + (i * 37 % 65) / 100), i * 1.7]; });
    for (let i = 0; i < HEAP; i++) heap.color(i, [C.paper, C.white, '#e8dcc0'][i % 3]);

    let mode = 'all', ml, ord, spare, page, cur, top1, miss, scan; // ord: các tờ theo thứ tự; cur: số của tờ đang kẹp
    const vi = n => n.toLocaleString('vi'), X = i => X0 + i * D, tint = c => c.dup ? C.red : c.got ? C.mint : c.fresh ? C.orange : c.id % 2 ? C.paper : '#e9dcc0';
    const put = (i, dx = 0, dy = 0, s = 1, ry = 0) => cards.set(ord[i].k, X(i) + dx, CY + dy, TZ, s, ry);
    const startAt = () => mode === 'cur' ? (cur == null ? 0 : ord.findIndex(c => c.id < cur)) : page * P;
    const place = () => {
      const on = mode !== 'all' && page > 0; cards.at.forEach((_, i) => cards.hide(i)); ord.forEach((c, i) => { put(i); cards.color(c.k, tint(c)); }); fly.visible = false; ml?.show(true).text('Thủ kho'); hot.show(false);
      for (let i = 0; i < 5; i++) xap.set(i, CART[0] - .2, Y + .42 + i * .21, CART[1], i < page ? 1 : 0, (i % 2 - .5) * .16); for (let i = 0; i < HEAP; i++) heap.hide(i);
      flag.visible = on; if (on) { flag.position.set(X(startAt()) - D / 2, Y + .3, TZ + .72); tag.set(mode === 'cur' ? 'sau ' + vi(cur) : `đếm ${page * P}`, mode === 'cur' ? C.yellow : C.gray, C.navy); }
      k.state(cart, null); cart.position.set(CART[0], Y, CART[1]); man.position.set(MX, Y + .4, -1.45);
      want.set(mode === 'all' ? 'Cho xin\nhết tất cả' : mode === 'cur' ? (cur == null ? 'Cho xin\n20 tờ đầu' : `20 tờ đứng\nsau tờ ${vi(cur)}`) : `Bỏ qua ${page * P},\nlấy 20 tờ`);
    };
    const stats = () => { k.stat('scan', scan ? vi(scan) : '…', scan > 60 ? 'bad' : scan ? 'good' : ''); k.stat('miss', miss, miss ? 'bad' : ''); };
    const fresh = () => { ord = Array.from({ length: N }, (_, i) => ({ k: i, id: 5000 - i })); spare = Array.from({ length: MAX - N }, (_, i) => N + i); page = miss = scan = 0; cur = null; top1 = 5000; };
    const hot = k.label([0, 0, 0], '', { tone: 'hot' }).show(false);
    const bump = async (list, txt) => { hot.target = [X(list[0]), CY + 1.95, TZ]; hot.text(txt).show(true); ml.show(false); await k.tween(450, t => list.forEach(i => put(i, 0, .85 * t, 1 + .3 * t, -1.45 * t)), k.ease.back); k.stage.shadowFrames = 2; await k.wait(700); };

    const dump = async () => {
      fresh(); place(); stats(); k.note('Kế toán xin hết 5.000 tờ một lần.'); const last = new Int8Array(HEAP);
      await k.tween(2600, t => {
        for (let i = 0; i < N; i++) if (t * N > i) cards.hide(ord[i].k);
        for (let i = 0; i < HEAP; i++) { const q = Math.min(1, Math.max(0, (t * 1.25 - i / HEAP) * 4)); if (q <= 0 || last[i]) continue; const [x, y, z, r] = spot[i], a = X0 + (i / HEAP) * 9; heap.set(i, a + (x - a) * q, y + Math.sin(q * Math.PI) * 1.3 + (1 - q) * .8, TZ + (z - TZ) * q, 1, r * q); if (q === 1) last[i] = 1; }
      }, k.ease.lin);
      scan = 5000; stats(); k.state(cart, 'hot'); hot.target = [CART[0], Y + 3.05, CART[1]]; hot.text('Kẹt cứng!').show(true); k.puff([CART[0], .5, CART[1] + .6], { color: [C.steel, C.white], n: 16, g: -.5, up: .7, size: .15, life: 1.3, grow: true });
      k.note('Xe đẩy kẹt cứng. Kho mệt, đường nghẽn, điện thoại đơ.', 'bad'); await k.shake(cart, 900, .05); await k.wait(500); k.note('Mà kế toán chỉ xem có một màn hình, chừng 20 tờ.', 'bad');
    };
    const take = async () => {
      if (page >= 5 || startAt() < 0 || startAt() >= ord.length) fresh();
      place(); const s = startAt(), n = page + 1, xs = X(s);
      if (mode === 'off' && s) {
        k.note(`Xấp ${n}: đếm lại từ tờ đầu, qua đủ ${s} tờ mới được lấy.`); let c0 = 0;
        await k.tween(300 + s * 24, t => { const c = Math.min(s, t * s | 0); for (let i = Math.max(0, c0 - 3); i < Math.min(s, c + 1); i++) put(i, 0, i > c - 3 && t < 1 ? .3 : 0); c0 = c; ml.text('đếm ' + c); k.stat('scan', c, c > 60 ? 'bad' : ''); man.position.x = MX + (xs - MX) * t; }, k.ease.lin);
      } else { k.note(s ? `Xấp ${n}: đi thẳng tới chỗ kẹp sách, khỏi đếm.` : 'Xấp 1: lấy 20 tờ đầu tiên.'); await k.move(man, { x: xs + .1 }, 500); }
      const got = ord.slice(s, s + P), dup = got.filter(c => c.got), skip = ord.slice(0, s).filter(c => !c.got && !c.fresh && !c.dup);
      scan = mode === 'off' ? s + got.length : got.length; page = n; cur = got[got.length - 1].id; miss += dup.length + skip.length; [...dup, ...skip].forEach(c => { c.dup = 1; }); got.forEach(c => { c.got = 1; }); stats();
      ml.text('Thủ kho'); got.forEach(c => cards.color(c.k, tint(c))); await k.tween(320, t => { for (let i = 0; i < got.length; i++) put(s + i, 0, .32 * Math.sin(t * Math.PI)); });
      const at = [...dup, ...skip].map(c => ord.indexOf(c));
      fly.visible = true; fly.position.set(xs + P * D / 2, CY + .95, TZ); await k.hop(fly, { x: CART[0] - .2, y: Y + .42 + (n - 1) * .21, z: CART[1] }, 1.1, 750); fly.visible = false;
      place(); man.position.x = xs + .1;
      if (at.length) { const w = dup.length ? `Trùng ${dup.length} tờ` : `Sót ${skip.length} tờ`; k.note(dup.length ? 'Chồng giấy bị đẩy lùi, nên tờ đã đưa lại được đưa lần nữa.' : 'Chồng giấy bị kéo lên, nên có tờ bị nhảy qua, không ai thấy.', 'bad'); await bump(at, w); return; }
      if (mode === 'off') k.note(n < 3 ? `Xong xấp ${n}, lật ${scan} tờ. Bấm lấy tiếp vài lần nữa xem.` : `Lật ${scan} tờ để lấy 20. Tới xấp 250 là lật 5.000 tờ.`, n < 3 ? '' : 'bad');
      else k.note(n < 2 ? 'Kẹp sách vào tờ cuối vừa đưa. Bấm lấy tiếp xem.' : `Xấp ${n} vẫn chỉ lật đúng 20 tờ. Xấp 250 cũng vậy.`, n < 2 ? '' : 'good');
    };
    const insert = () => k.run(async () => {
      if (!spare.length) fresh(); const c = { k: spare.shift(), id: ++top1, fresh: 1 }; ord.unshift(c); place(); cards.color(c.k, C.orange); const f0 = X(startAt()) - D / 2;
      k.note(`Có biên nhận mới số ${vi(c.id)}, chen vào đầu chồng.`); if (mode === 'cur' && page) flag.position.x = f0 - D;
      await k.tween(700, t => { put(0, 0, (1 - t) * 1.7, 1 + (1 - t) * .5, -1.45 * (1 - t)); const q = Math.min(1, t * 1.6); for (let i = 1; i < ord.length; i++) put(i, -D * (1 - q)); if (mode === 'cur' && page) flag.position.x = f0 - D * (1 - q); }); k.puff([X0, CY + .9, TZ], { color: C.orange, n: 8 });
      k.note(mode === 'all' ? 'Chồng giấy cứ dày thêm mỗi ngày.' : !page ? 'Lấy một xấp trước, rồi chen thêm tờ mới sẽ thấy khác.' : mode === 'off' ? 'Mọi tờ lùi một chỗ, vạch đếm thì đứng yên. Lấy tiếp xem.' : 'Kẹp bám vào tờ giấy nên lùi theo. Lấy tiếp xem.');
    });
    const pull = () => k.run(async () => {
      const s = Math.max(0, startAt()), i = Math.max(0, s - 1); if (ord.length < P * 2) fresh(); place(); const c = ord[i], fx = X(s) - D / 2;
      k.note(`Khách đòi xóa, rút tờ ${vi(c.id)} ra khỏi chồng.`); cards.color(c.k, C.orange); ord.splice(i, 1); spare.push(c.k); const x = X(i);
      await k.tween(600, t => cards.set(c.k, x, CY + t * 1.5, TZ, 1 + t * .4, -1.45 * t)); k.puff([x, CY + 1.9, TZ], { color: C.paper, n: 8 }); cards.hide(c.k);
      await k.tween(400, t => { for (let j = i; j < ord.length; j++) put(j, D * (1 - t)); if (mode === 'cur' && page) flag.position.x = fx - D * t; });
      k.note(mode === 'all' || !page ? 'Lấy một xấp trước, rồi rút một tờ sẽ thấy khác.' : mode === 'off' ? 'Mọi tờ dồn lên một chỗ, vạch đếm thì đứng yên. Lấy tiếp xem.' : 'Kẹp có ghi số tờ, nên vẫn biết đọc tiếp từ đâu.');
    });
    k.explain(ask, 'Phiếu xin', () => ({ all: 'xin hết một lần, không có giới hạn.', off: 'chỉ nói bỏ qua bao nhiêu tờ, nên kho phải đếm lại.', cur: 'nói rõ đọc tiếp sau tờ nào.' })[mode], { y: -.12, z: .5 });
    k.explain(cart, 'Xe đẩy', 'chở được ít thôi: đường truyền và bộ nhớ điện thoại đều có hạn.', { y: -.12, z: .75 });
    k.explain(tray, 'Khay đang mở', '100 tờ mới nhất. Màu xanh là đã đưa, màu giấy là chưa đưa.', { y: -.1, z: .8, x: -.1 });
    ml = k.explain(man, 'Thủ kho', () => mode === 'off' ? 'không nhớ gì, lần nào cũng đếm lại từ tờ đầu.' : 'đi tìm tờ giấy theo phiếu xin.', { y: 1.3 });
    k.tap(flag, () => k.note(mode === 'cur' ? 'Kẹp sách: bám vào một tờ, tờ đi đâu kẹp theo đó.' : 'Vạch đếm: chỉ là một con số, không biết đang trỏ vào tờ nào.')); k.tap(shelf, () => k.note('Các ngăn kéo phía sau: gần 5.000 tờ cũ hơn.'));
    const again = () => k.run(async () => { fresh(); place(); stats(); });
    again();

    return {
      fit: { center: [0, 1.35, .1], box: [10.8, 3.5, 5], az: .08, pol: 1.02, tall: { box: [10.6, 3.6, 4.4], az: .04, pol: 1 } },
      stats: [['scan', 'Tờ phải lật'], ['miss', 'Trùng hoặc sót']],
      controls: [
        { type: 'seg', id: 'mode', options: [['all', 'Đưa hết'], ['off', 'Đếm từ đầu'], ['cur', 'Kẹp sách']], value: 'all' },
        { type: 'btn', id: 'go', label: 'Lấy biên nhận', main: true },
        { type: 'btn', id: 'new', label: 'Chen tờ mới' },
        { type: 'btn', id: 'del', label: 'Rút một tờ' },
      ],
      hello: 'Cuối tháng, kế toán xin xem biên nhận. Bấm “Lấy biên nhận”.',
      on(id, v) {
        if (id === 'mode') { mode = v; again(); k.note({ all: 'Xin bao nhiêu đưa bấy nhiêu, không có giới hạn.', off: 'Mỗi lần 20 tờ. Kho chỉ nhận con số “bỏ qua mấy tờ”.', cur: 'Mỗi lần 20 tờ. Kẹp sách vào tờ cuối vừa đưa.' }[v]); }
        if (id === 'go') k.run(mode === 'all' ? dump : take); if (id === 'new') insert(); if (id === 'del') pull();
      },
      tick(dt, t) { acc.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
