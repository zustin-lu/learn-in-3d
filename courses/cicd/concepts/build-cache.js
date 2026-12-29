// Xe đi chợ xa hay lấy trên kệ cạnh lò: kệ dán nhãn theo lockfile, và chuyện gì xảy ra khi nhãn không đổi theo.
import { makeNode } from '../world/models.js';
const TAG = ['a91f', 'c07b', '5e2d', 'b84c']; // mã của lockfile qua từng lần đổi thư viện

export default {
  real: 'Cái kệ cạnh lò',
  map: [['Chợ xa', 'Kho thư viện trên mạng (npm…)'], ['Kệ sát bên lò', 'Cache của CI'], ['Nhãn dán trên hũ', 'Cache key: mã băm của lockfile'], ['Hũ nhãn cũ, đồ đã khác', 'Cache thiu (stale cache)']],
  plain: 'Ngày nào cũng ra chợ xa mua đúng từng ấy bột thì phí quá. Mua một lần, cất lên kệ cạnh lò, dán nhãn ghi rõ mua những gì. Danh sách chưa đổi thì lấy trên kệ. Đổi rồi mới đi chợ lại.',
  kid: ['Lỡ kệ có hũ bột cũ mà mình không biết thì sao ạ?',
    ['Nhìn nhãn. Nhãn phải khớp danh sách hôm nay, lệch một món là đi mua hũ mới.', '“Vậy là phải đọc nhãn trước khi mở hũ!”'],
    ['Cache key là hash của lockfile. Lockfile đổi thì miss, không lấy nhầm bản cũ.', '“Hát của lốc phai là bài gì ạ?” Đúng, mà Na không hiểu. Kể chuyện cái nhãn dán trên hũ đi.'],
    ['Không sao, để trên kệ cạnh lò thì ấm, bao lâu bột cũng y như vừa mới mua về.', '“Bột để hoài cũng không hư ạ?” Hư chứ. Vì vậy hũ nào cũng phải có nhãn để biết là hũ cũ.']],
  gaps: [
    ['Dán đại một cái nhãn “đồ làm bánh” cho dễ được không?', 'Vậy thì danh sách đổi mà nhãn vẫn y cũ. Bạn mở kệ, lấy nhầm đồ cũ mà cứ tưởng là đồ mới.', 'Chọn “Nhãn cố định” và “Đổi thư viện”, bấm “Chạy CI”.'],
    ['Đổi danh sách thì mất công đi chợ lại, vậy kệ có ích gì?', 'Đi chợ lại đúng một lần thôi. Mấy lần sau danh sách y vậy thì lại có sẵn trên kệ.', 'Chọn “Theo lockfile” và “Đổi thư viện”, bấm “Chạy CI”, rồi đổi lại “Chỉ sửa code” và bấm nữa.'],
    ['Kệ đầy thì sao ạ?', 'Hũ nào lâu không ai đụng tới thì bỏ. Mất cũng không sao, cùng lắm là đi chợ thêm một lần.'],
  ],
  when: ['CI lần nào cũng tải lại y chừng đó thư viện', 'Đồ tải về hiếm khi đổi, còn code thì đổi hằng ngày', 'Build ra image nhiều lớp, lớp dưới ít đổi'],
  cost: ['Đặt key sai là chạy bằng đồ cũ mà CI vẫn xanh', 'Ai mở được pull request là đọc được, đừng cất secret', 'Lỗi do cache rất khó đoán, phải nhớ thử xóa cache'],
  numbers: [['Tải 1.200 gói từ mạng', '~4 phút'], ['Lấy từ cache', '~10 giây'], ['GitHub giữ mặc định cho một kho', '10 GB'], ['Không ai dùng thì bị xóa sau', '7 ngày']],
  say: 'Tôi cache thư viện theo mã băm của lockfile: lockfile chưa đổi thì lấy lại, đổi thì tải mới. Cache chỉ để nhanh, xóa hết thì CI vẫn phải chạy đúng, và không bao giờ cất secret trong đó.',
  deep: [
    ['Lockfile đổi một gói thì phải tải lại cả 1.200 gói à?', 'Không nhất thiết. restore-keys cho phép lấy tạm cache gần giống nhất, rồi npm ci chỉ tải phần còn thiếu. Vì npm ci cài đúng theo lockfile nên kết quả vẫn đúng.'],
    ['Vì sao nhánh mới của tôi không thấy cache của nhánh bên cạnh?', 'GitHub chỉ cho đọc cache của chính nhánh đó, của nhánh mặc định, và của nhánh gốc của pull request. Nên để main chạy CI cho có cache, nhánh nào cũng dùng được.'],
    ['Docker cũng có cache, dùng sao cho trúng?', 'Một lớp đổi thì mọi lớp sau nó phải làm lại. Nên chép package.json và lockfile trước, cài thư viện, rồi mới chép code. Sửa code thì khỏi cài lại.'],
  ],
  quiz: [
    { q: 'Cache đặt key cố định là “deps”. Đổi thư viện rồi mà CI vẫn chạy bản cũ. Sửa sao?', a: ['Cho mã băm của lockfile vào key', 'Tắt hẳn cache cho chắc ăn', 'Mỗi sáng xóa cache một lần'], ok: 0, why: 'Key phải đổi khi đồ bên trong đổi. Tắt hẳn thì đúng nhưng chậm, còn xóa mỗi sáng thì cả ngày hôm đó vẫn sai được.' },
    { q: 'Dockerfile chép hết code vào rồi mới cài thư viện. Sửa một chữ trong code thì sao?', a: ['Chỉ lớp code làm lại, nhanh', 'Thư viện cũng phải cài lại', 'Docker báo lỗi vì lệch lớp'], ok: 1, why: 'Lớp code nằm trước nên nó đổi là mọi lớp sau làm lại. Chép lockfile và cài thư viện trước, chép code sau cùng.' },
    { q: 'Bạn cùng nhóm đặt cache key theo mã commit cho chắc. Kết quả là gì?', a: ['Chạy đúng, và lại nhanh hơn trước', 'Lâu lâu lấy nhầm đồ của nhánh khác', 'Hầu như lần nào cũng trượt cache'], ok: 2, why: 'Commit nào cũng khác nhau nên không bao giờ khớp nhãn cũ. Key nên theo cái quyết định đồ bên trong, tức là lockfile.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SH = [1.35, -1.35], OV = [3.75, -1.1];
    k.platform(11.6, 6.4, '#f1e2c8', .14);
    // Đường ra chợ
    k.build([[G.box(7.4, .03, 1.15, .01), C.gray, -1.2, .02, 0], ...Array.from({ length: 8 }, (_, i) => [G.box(.45, .035, .08, .01), '#ffffff', -4.4 + i * .92, .025, 0])]).position.set(0, Y, 1.55);
    const shop = makeNode(k, { k: 'registry' }); shop.position.set(-4.3, Y, -.95); shop.scale.setScalar(1.05);
    const shopL = k.explain(shop, 'Kho trên mạng', 'nơi chứa mọi thư viện. Xa, và lúc đông thì chậm.', { y: 2.35 });
    const truck = k.truck(C.sky), A = -3.9, B = 1.5; truck.position.set(A, Y, 1.55);
    const oven = makeNode(k, { k: 'build' }); oven.position.set(OV[0], Y, OV[1]); oven.scale.setScalar(1.15); const ovenL = k.explain(oven, 'Máy CI', 'mỗi lượt là một máy sạch trơn, chưa có thư viện nào hết.', { y: 2.45 });
    // Kệ và các hũ
    const shelf = k.build([[G.box(.12, 2, .8, .03), C.woodDark, -1.05, 1, 0], [G.box(.12, 2, .8, .03), C.woodDark, 1.05, 1, 0], ...[.12, 1.05, 1.94].map(y => [G.box(2.2, .1, .85, .03), C.wood, 0, y, 0])]); shelf.position.set(SH[0], Y, SH[1]);
    const shelfL = k.explain(shelf, 'Kệ (cache)', () => mode === 1 ? 'hũ dán nhãn theo mã của lockfile. Khớp nhãn mới được lấy.' : mode === 2 ? 'nhãn lúc nào cũng là “deps”, đồ bên trong mới hay cũ không ai biết.' : 'chưa dùng. Lượt nào cũng ra chợ.', { y: 2.35 });
    const jars = TAG.map((_, i) => { const j = k.build([[G.cyl(.27, .29, .5, 24), [C.yellow, C.mint, C.purple, C.orange][i], 0, .25, 0], [G.cyl(.21, .21, .12, 20), C.woodDark, 0, .55, 0]]), s = k.sign('', .5, .25, { bg: C.paper, size: .19 }), g = k.group(j, s); s.position.set(0, .26, .3); g.userData.s = s; g.userData.j = j; return g; });
    const at = i => [SH[0] + (i % 2 ? .5 : -.5), Y + (i > 1 ? 1.1 : .17), SH[1] + .05];
    // Danh sách cần mua hôm nay
    const board = k.build([[G.box(.1, 1, .1, .03), C.woodDark, 0, .5, 0], [G.box(1.75, .95, .1, .06), C.paper, 0, 1.3, 0]]), list = k.sign('', 1.6, .8, { bg: 'none', fg: C.navy }), lock = k.group(board, list); list.position.set(0, 1.3, .07); lock.position.set(-1.5, Y, -1.35);
    k.explain(lock, 'Lockfile', 'ghi đúng tên và số bản của từng gói. Đổi một gói là mã khác liền.', { y: 2 });
    const cake = k.cake(C.pink); cake.scale.setScalar(.9);

    let mode = 0, change = false, ver = 0, have = -1, spin = 0; // have: hũ đang nằm trên kệ (mới nhất)
    const show = () => jars.forEach((j, i) => { j.visible = mode === 1 ? i <= have && i > have - 4 && kept.has(i) : mode === 2 && i === have; if (j.visible) { j.position.set(...at(mode === 1 ? i : 0)); j.scale.setScalar(1); j.userData.s.set(mode === 1 ? TAG[i] : 'deps'); k.state(j.userData.j, null); } });
    const kept = new Set(), paper = () => list.set(`Cần 1.200 gói\nmã ${TAG[ver]}`);
    const idle = () => { truck.position.set(A, Y, 1.55); truck.rotation.y = 0; cake.visible = false; k.state(cake, null); k.state(oven, null); k.state(shelf, mode ? null : 'ghost'); shelfL.text(mode ? 'Kệ (cache)' : 'Chưa có kệ').cls(mode ? '' : 'off'); shopL.cls(''); ovenL.text('Máy CI').cls(''); spin = 0; paper(); show(); k.stat('get', '–'); k.stat('all', '–'); k.stat('hit', '–'); };
    const wipe = () => { ver = 0; have = mode === 2 ? 0 : -1; kept.clear(); idle(); };
    const clock = async (ms, from, to) => k.tween(ms, f => ovenL.text(`${(from + (to - from) * f).toLocaleString('vi', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} phút`), k.ease.lin);

    const run = () => k.run(async () => {
      idle(); if (change) { if (ver === TAG.length - 1) { ver = 1; have = 0; kept.clear(); kept.add(0); show(); } else ver++; paper(); k.shake(lock, 400); k.note(`Thêm một gói mới. Lockfile đổi nên mã cũng đổi: ${TAG[ver]}.`); await k.wait(900); }
      const hit = mode === 1 ? kept.has(ver) : mode === 2 && have >= 0, stale = hit && mode === 2 && have !== ver;
      if (mode) { k.shake(shelf, 350, .04); shelfL.text(hit ? mode === 1 ? `Có hũ ${TAG[ver]}` : 'Có hũ “deps”' : `Không có hũ ${TAG[ver]}`).cls(hit ? 'good' : 'yel'); k.stat('hit', hit ? 'trúng' : 'trượt', hit ? 'good' : 'warn'); await k.wait(800); }
      if (hit) {
        const j = jars[mode === 1 ? ver : have]; k.note(mode === 2 && change ? 'Nhãn vẫn là “deps”, y như cũ. Máy tưởng đúng đồ nên lấy luôn.' : 'Nhãn khớp, lấy luôn trên kệ. Khỏi ra chợ.'); await k.hop(j, { x: OV[0] - .2, y: Y + 1.1, z: OV[1] + 1 }, .8, 650); k.stat('get', '~10 giây', 'good'); await k.wait(250); await k.hop(j, { x: at(mode === 1 ? ver : 0)[0], y: at(mode === 1 ? ver : 0)[1], z: at(0)[2] }, .7, 500);
      } else {
        shopL.cls('yel'); k.note(mode ? 'Kệ chưa có đúng hũ này. Đành đi chợ một chuyến.' : 'Máy sạch trơn, nên lại ra chợ tải đủ 1.200 gói.'); const run = clock(2600, 0, 4); await k.move(truck, { x: B }, 2500, k.ease.io); await run; k.stat('get', '4 phút', mode ? '' : 'bad'); shopL.cls('');
        if (mode) { have = ver; kept.add(ver); show(); const j = jars[ver], p = j.position.clone(); j.position.set(B, Y + .9, 1.5); k.note('Mang về, dán nhãn, cất lên kệ cho lượt sau.'); await k.hop(j, p, 1.2, 700); shelfL.text(`Đã cất hũ ${TAG[ver]}`).cls('good'); }
      }
      spin = 1; const base = hit ? .2 : 4; await clock(900, base, base + 2); spin = 0; const total = hit ? '~2 phút' : '6 phút'; ovenL.text(total).cls(hit ? 'good' : ''); k.stat('all', total, hit ? 'good' : mode ? '' : 'bad');
      cake.visible = true; cake.position.set(OV[0], Y + .6, OV[1] + .7); await k.hop(cake, { x: OV[0], y: Y, z: 1.2 }, .6, 500);
      if (stale) { k.stat('hit', 'thiu', 'bad'); k.state(jars[have].userData.j, 'hot'); shelfL.text(`Đồ cũ: ${TAG[have]}`).cls('hot'); k.state(cake, 'hot'); ovenL.text('CI xanh giả').cls('hot'); k.note(`Cần ${TAG[ver]} mà trong hũ là ${TAG[have]}. CI xanh nhờ gói cũ, lên thật thì hỏng.`, 'bad'); return; }
      k.puff([OV[0], .9, 1.2], { n: 10, color: C.mint });
      k.note(!mode ? 'Hết 6 phút thì 4 phút là đi chợ. Lượt sau y vậy, dù chẳng thư viện nào đổi.' : hit && mode === 2 ? 'Đang ổn, vì danh sách chưa đổi. Giờ chọn “Đổi thư viện” rồi chạy lại xem.' : hit ? 'Từ 6 phút còn ~2 phút. Code đổi hằng ngày, thư viện thì lâu lâu mới đổi.' : change ? 'Đồ đã đổi nên tải lại là đúng. Chọn “Chỉ sửa code” rồi chạy nữa: lại trúng.' : 'Lần đầu phải trả đủ 6 phút. Bấm chạy thêm lần nữa xem.', mode ? 'good' : 'bad');
    });
    wipe();

    return {
      fit: { center: [-.1, 1.15, .2], box: [11, 3.1, 5], az: .16, pol: .98, tall: { box: [10.8, 2.9, 4.6], az: .04, pol: .92 } },
      stats: [['get', 'Tải thư viện'], ['all', 'Cả lượt CI'], ['hit', 'Cache']],
      controls: [
        { type: 'seg', id: 'mode', options: [['0', 'Không cache'], ['1', 'Theo lockfile'], ['2', 'Nhãn cố định']], value: '0' },
        { type: 'btn', id: 'go', label: 'Chạy CI', main: true },
        { type: 'seg', id: 'chg', label: 'Lần này', options: [['code', 'Chỉ sửa code'], ['lib', 'Đổi thư viện']], value: 'code' },
      ],
      hello: 'Bấm “Chạy CI” hai lần, xem lần nào cũng phải đi chợ xa.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'chg') { change = v === 'lib'; k.run(async () => idle()); k.note(change ? 'Lượt tới có người thêm một thư viện.' : 'Lượt tới chỉ sửa code, danh sách thư viện y nguyên.'); return; }
        mode = +v; k.run(async () => wipe()); k.note(['Không cất gì lại, lượt nào cũng tải từ đầu.', 'Kệ còn trống. Mỗi hũ sẽ dán nhãn theo mã của lockfile.', 'Trên kệ có sẵn một hũ từ tuần trước. Nhãn lúc nào cũng là “deps”.'][mode]);
      },
      tick(dt, t) { oven.rotation.z = spin ? Math.sin(t * 22) * .012 : 0; },
    };
  },
};
