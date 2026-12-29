// Phòng ăn 20 khách và 2 nhân viên: món mới nằm sẵn trên bàn dưới nắp, công tắc quyết định mở nắp cho ai.
import { makeNode } from '../world/models.js';
const N = 20, S = 2, LV = { off: 0, staff: 2, ten: 4, all: 22 };

export default {
  real: 'Món mới có nắp đậy',
  map: [['Bưng món lên bàn, đậy nắp', 'Deploy code, flag tắt'], ['Mở nắp cho từng bàn', 'Release: bật cho từng nhóm'], ['Đậy nắp lại', 'Tắt flag (kill switch)'], ['Nắp cũ không ai dọn', 'Flag bỏ quên']],
  plain: 'Món mới làm mãi chưa xong thì cứ để sẵn trên bàn, nhưng đậy nắp lại. Xong rồi thì mở cho cô phục vụ nếm trước, rồi vài khách, rồi cả tiệm. Có gì không ổn thì đậy lại liền.',
  kid: ['Chưa cho ăn thì bưng ra bàn sớm làm gì ạ?',
    ['Bưng sẵn thì lúc muốn mời chỉ cần mở nắp, muốn thôi thì đậy lại liền.', '“Mở nắp nhanh hơn bưng cả mâm!”'],
    ['Để tách deploy khỏi release, bật tắt bằng flag mà không phải ra bản mới.', '“Phờ-lác là gì ạ?” Đúng, mà Na không hiểu. Kể cái nắp đậy mở ra đậy vào đi.'],
    ['Vì đậy nắp để lâu thì món ăn tự chín thêm, mở ra sẽ ngon hơn hẳn lúc đầu.', '“Cái nắp biết nấu ăn ạ?” Không. Nắp chỉ che lại, còn món thì vẫn phải có người làm cho xong.']],
  gaps: [
    ['Mở nắp ra mới biết món bị mặn thì sao?', 'Đậy lại là xong, chỉ vài giây. Khỏi phải dọn bàn rồi bưng mâm khác ra.', 'Chọn “Có nắp”, bấm “Đưa lên”.'],
    ['Ai được mở nắp trước?', 'Người trong tiệm trước, rồi vài khách, rồi mọi người. Tới đâu có chuyện thì dừng ở đó.', 'Chọn “Có nắp”, bấm “Đưa lên”, rồi bấm “Gạt công tắc” vài lần.'],
    ['Món ngon rồi thì để cái nắp đó làm gì nữa ạ?', 'Bỏ đi. Nắp cũ chất đống thì không ai nhớ cái nào của món nào, đụng vào là lộn.', 'Chọn “Có nắp”, bấm “Nửa năm sau”.'],
  ],
  when: ['Tính năng làm nhiều tuần mà vẫn muốn gộp mỗi ngày', 'Muốn mở dần theo nhóm khách', 'Cần tắt gấp một phần mà không ra bản mới'],
  cost: ['Code phải chạy đúng cả khi bật lẫn khi tắt', 'Công tắc cũ phải gỡ, không thì chất đống', 'Đổi công tắc cũng là đổi production, cần ghi lại'],
  numbers: [['Công tắc để ra tính năng (release)', 'vài ngày tới vài tuần'], ['Công tắc thử nghiệm (experiment)', 'vài giờ tới vài tuần'], ['Công tắc theo quyền của khách', 'có thể vài năm'], ['Tắt khi có chuyện', '~vài giây']],
  say: 'Tôi tách deploy khỏi release: code gộp vào nhánh chính mỗi ngày nhưng nằm sau flag đang tắt. Xong thì bật cho nhân viên, 10% khách, rồi tất cả, có lỗi thì tắt flag. Mỗi release flag có sẵn việc gỡ và ngày hết hạn ngay từ lúc tạo.',
  deep: [
    ['Có mấy loại flag?', 'Theo Pete Hodgson: release (che tính năng chưa xong), experiment (thử A/B), ops (như cầu dao để tắt gấp), permissioning (mở theo quyền, ví dụ khách trả tiền). Hai loại đầu nên gỡ sớm.'],
    ['Làm sao để flag cũ không chất đống?', 'Tạo flag thì tạo luôn việc gỡ nó, đặt ngày hết hạn, viết test tự báo đỏ khi quá hạn (time bomb), và giới hạn số flag được mở cùng lúc.'],
    ['Khác canary ở đâu?', 'Canary chia khách theo máy đang chạy bản nào, tắt là rút cả bản. Flag chia trong cùng một bản, tắt đúng một tính năng, phần còn lại vẫn chạy. Hai cái hay đi chung với nhau.'],
  ],
  quiz: [
    { q: 'Thẻ thành viên làm sáu tuần mới xong. Gộp code thế nào để cuối cùng không vỡ trận?', a: ['Gộp mỗi ngày, che sau một công tắc tắt', 'Để nhánh riêng, sáu tuần sau gộp một lần', 'Gộp mỗi ngày, ghi chú “đang thử nghiệm”'], ok: 0, why: 'Gộp nhỏ mỗi ngày thì ít đụng nhau, và công tắc tắt thì khách chưa thấy đồ dở dang.' },
    { q: 'Bật tính năng mới cho 10% khách thì đơn hàng lỗi tăng vọt. Nhanh nhất là làm gì?', a: ['Sửa code rồi chờ cả dây chuyền chạy', 'Bật cho 100% để có thêm số liệu', 'Tắt công tắc, rồi mới tìm lỗi'], ok: 2, why: 'Tắt là khách hết thấy sau vài giây, không cần ra bản mới. Sau đó tìm lỗi trong yên tĩnh.' },
    { q: 'Có 200 công tắc, nhiều cái đã bật cho mọi người từ năm ngoái. Rủi ro là gì?', a: ['Không sao, đã bật hết thì như không có', 'Có người gạt nhầm cái cũ, code cũ sống lại', 'App không mở nổi vì quá 100 công tắc'], ok: 1, why: 'Nhánh code cũ vẫn nằm đó, không ai còn test. Tính năng ổn rồi thì gỡ cả công tắc lẫn code cũ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, T = N + S, CC = [C.yellow, C.sky, C.mint, C.orange, C.purple];
    k.platform(11, 7, '#ead9c0', .14);
    // Bàn 0, 1 là của nhân viên (đội mũ), còn lại là khách. Mỗi bàn một món, một nắp.
    const at = i => i < S ? [-1.55, -1.75 + i * 2.1] : [-.25 + ((i - S) % 5) * 1.12, -2.3 + ((i - S) / 5 | 0) * 1.42];
    k.build([[G.box(1.3, .05, 5.2, .05), '#dbe7ea', -1.55, Y + .025, -.35]]);
    const table = k.many([[G.box(.82, .06, .62, .03), C.wood, 0, .45, 0], ...[-.33, .33].flatMap(x => [-.23, .23].map(z => [G.box(.06, .43, .06, .01), C.woodDark, x, .22, z]))], T), dish = k.many([[G.cyl(.26, .26, .03, 20), C.white, 0, .015, 0], [G.cyl(.18, .18, .17, 20), '#ffe1c2', 0, .11, 0], [G.cyl(.19, .19, .06, 20), C.orange, 0, .2, 0], [G.sph(.05, 8), C.red, 0, .25, 0]], T), lid = k.many([[G.dome(.29, 20), '#a9b8b2', 0, 0, 0], [G.cyl(.31, .31, .03, 24), C.steel, 0, .01, 0], [G.sph(.05, 10), C.yellow, 0, .32, 0]], T);
    const folk = k.crowd(T); for (let i = 0; i < T; i++) { const [x, z] = at(i); table.set(i, x, Y, z); folk.set(i, x, z - .6, 0, .9, Y); }
    // Ba công tắc trên bảng: nhân viên, 10% khách, tất cả
    const knobs = [1.18, .82, .46].map(y => { const a = k.mesh(G.cap(.135, .28), C.steel), b = k.mesh(G.sph(.14, 14), '#ffffff'); a.rotation.z = Math.PI / 2; a.position.set(.28, y, .22); b.position.set(.13, y, .28); return [a, b]; }), panel = k.group(makeNode(k, { k: 'flag' }), ...knobs.flat()); panel.scale.setScalar(1.25); panel.position.set(-3.95, Y, -1.5); panel.rotation.y = .25;
    const knob = v => knobs.forEach(([a, b], i) => { const on = LV[v] >= [2, 4, 22][i]; a.material.color.set(on ? C.mint : C.steel); b.position.x = on ? .43 : .13; a.visible = b.visible = covered; });
    const pL = k.explain(panel, 'Công tắc', 'nhân viên, 10% khách, tất cả. Gạt là đổi ngay, khỏi ra bản mới.', { y: 1.9 });
    const cart = k.group(k.build([[G.box(1.3, .08, .8, .03), C.wood, 0, .62, 0], [G.box(1.3, .06, .8, .03), C.wood, 0, .28, 0], ...[-.55, .55].flatMap(x => [-.32, .32].map(z => [G.box(.06, .6, .06, .01), C.steel, x, .34, z]))]), (() => { const d = k.cake(C.orange); d.scale.setScalar(.7); d.position.y = .66; return d; })()), HOME = [-4.05, 1.75]; cart.position.set(HOME[0], Y, HOME[1]);
    const cartL = k.explain(cart, 'Món mới', 'thẻ thành viên, làm sáu tuần. Hôm nay mới xong một nửa.', { y: 1.45 });
    const staffL = k.explain([-1.55, 1.62, -2.25], 'Nhân viên', 'người trong tiệm, thấy món mới đầu tiên.', { y: 0 }), guestL = k.explain([2, 1.62, -2.8], '20 khách', 'mỗi bàn là một khách, tương đương 5% số khách.', { y: 0 });
    // Đống công tắc bị bỏ quên
    const junk = k.many([[G.box(.42, .16, .3, .04), C.white, 0, .08, 0], [G.cyl(.03, .03, .26, 8), C.steel, .06, .27, 0, { rz: -.5 }], [G.sph(.07, 10), C.red, .13, .4, 0]], 24), JUNK = i => [-4.75 + (i % 4) * .5, Y + (i / 12 | 0) * .2, -.35 + ((i / 4 | 0) % 3) * .38];

    let covered = false, live = false, level = 'off', bug = false; const up = new Array(T).fill(0), want = new Array(T).fill(0);
    const seen = () => { let n = 0; for (let i = S; i < T; i++) n += live && (!covered || want[i]) ? 1 : 0; k.stat('see', n + '/20', n && !covered ? 'bad' : ''); return n; };
    const place = i => { const [x, z] = at(i); if (live) dish.set(i, x, Y + .49, z, 1); else dish.hide(i); if (live && covered) { const u = up[i]; lid.set(i, x + u * .42, Y + .5 + u * .42, z - u * .12, 1 - u * .3); } else lid.hide(i); };
    const mood = (i, bad) => folk.color(i, bad ? C.red : i < S ? C.navy : CC[i % 5]);
    const setLevel = async (v, ms = 420) => { level = v; knob(v); const from = up.slice(); for (let i = 0; i < T; i++) want[i] = i < LV[v] ? 1 : 0; seen(); pL.text({ off: 'Công tắc: tắt', staff: 'Mở cho nhân viên', ten: 'Mở cho 10% khách', all: 'Mở cho tất cả' }[v]).cls(v === 'off' ? '' : 'yel'); await k.tween(ms, t => { for (let i = 0; i < T; i++) { up[i] = from[i] + (want[i] - from[i]) * t; place(i); } }, k.ease.out); };
    const reset = () => {
      live = false; bug = false; level = 'off'; up.fill(0); want.fill(0); for (let i = 0; i < T; i++) { place(i); mood(i); } cart.position.set(HOME[0], Y, HOME[1]); cart.rotation.y = 0; cart.children[1].visible = true;
      k.state(panel, covered ? null : 'ghost'); knob('off'); pL.text(covered ? 'Công tắc: tắt' : 'Chưa có công tắc').cls(covered ? '' : 'off'); staffL.text('Nhân viên'); guestL.text('20 khách').cls(''); for (let i = 0; i < 24; i++) junk.hide(i); cartL.show(true); k.stat('see', '0/20'); k.stat('kill', '–'); k.stat('old', covered ? 1 : 0);
    };
    const serve = async () => { cart.children[1].visible = false; live = true; const [sx, sz] = HOME, order = [...Array(T).keys()]; await Promise.all(order.map(i => { const [x, z] = at(i); return k.tween(420, t => { const y = Y + .55 + Math.sin(t * Math.PI) * 1.3, X = sx + (x - sx) * t, Z = sz + (z - sz) * t; dish.set(i, X, y - t * .06, Z, 1); if (covered) lid.set(i, X, y - t * .06, Z, 1); }, k.ease.io, i * 28); })); order.forEach(place); seen(); };
    const run = () => k.run(async () => {
      reset(); await k.wait(200);
      if (!covered) {
        k.note('Đưa món lên cho kịp, dù mới làm xong một nửa.'); await serve(); await k.wait(300); for (let i = S; i < T; i++) mood(i, true); guestL.text('Nút này hỏng à?').cls('hot'); k.note('Cả 20 khách thấy ngay món dở dang. Muốn rút lại phải chờ ra một bản mới.', 'bad');
        for (let m = 10; m <= 30; m += 10) { await k.wait(650); k.stat('kill', m + ' phút', 'bad'); } live = false; for (let i = 0; i < T; i++) { place(i); mood(i); } seen(); guestL.text('20 khách').cls(''); cart.children[1].visible = true;
        k.note('Lên là ai cũng thấy, rút thì mất ~30 phút. Đưa code lên và cho khách dùng đang dính làm một.', 'bad'); return;
      }
      k.note('Món lên bàn nhưng còn đậy nắp. Code đã ở tiệm thật, khách chưa thấy gì.'); await serve(); await k.wait(1300);
      k.note('Làm xong rồi. Mở cho nhân viên trước, rồi 10% khách.'); await setLevel('staff'); await k.wait(800); await setLevel('ten'); await k.wait(700);
      bug = true; mood(S, true); mood(S + 1, true); const [x, z] = at(S); k.puff([x + .5, 1.3, z], { n: 12, color: C.red }); guestL.text('2 khách: tính sai điểm!').cls('hot'); k.note('Hai khách gặp lỗi. Gạt công tắc về tắt!', 'bad'); await k.wait(1100);
      await setLevel('off', 260); mood(S); mood(S + 1); guestL.text('20 khách').cls('good'); k.stat('kill', '~vài giây', 'good'); k.note('Đậy nắp lại sau vài giây, không cần ra bản mới. Sửa xong thì mở tiếp cho từng nhóm.', 'good');
    });
    const turn = () => {
      if (!covered) return k.note('Chưa có công tắc nào để gạt. Chọn “Có nắp” trước đã.');
      if (!live) return k.note('Món chưa lên bàn. Bấm “Đưa lên” trước.');
      const v = { off: 'staff', staff: 'ten', ten: 'all', all: 'off' }[level]; k.run(async () => { for (let i = 0; i < T; i++) mood(i); guestL.text('20 khách').cls(''); await setLevel(v); k.note({ off: 'Tắt: món vẫn nằm trên bàn, không ai thấy.', staff: 'Chỉ nhân viên thấy. Khách không hay biết gì.', ten: 'Mở cho 2 trên 20 khách. Nhìn họ dùng ổn rồi mới mở thêm.', all: 'Ai cũng dùng được. Chạy ổn rồi thì gỡ công tắc này đi.' }[v], v === 'all' ? 'good' : ''); });
    };
    const later = () => k.run(async () => {
      if (!covered) { k.note('Chưa dùng công tắc nào thì chưa có gì để dọn. Chọn “Có nắp” trước.'); return; }
      reset(); cartL.show(false); k.note('Nửa năm, mỗi tính năng thêm một công tắc. Tính năng xong rồi mà không ai gỡ.');
      for (let i = 0; i < 24; i++) { const [x, y, z] = JUNK(i); k.tween(260, t => junk.set(i, x, y + (1 - t) * 1.6, z, 1, i * 1.3), k.ease.in); k.stat('old', i + 2, i > 10 ? 'bad' : 'warn'); await k.wait(95); }
      k.state(panel, 'hot'); pL.text('Cái nào của ai?').cls('hot'); k.note('Không ai dám chắc gạt cái cũ thì ra sao. Tạo công tắc thì ghi luôn ngày gỡ.', 'bad');
    });
    reset();

    return {
      fit: { center: [-.1, .8, -.1], box: [10, 2.2, 6], az: 0, pol: .82, tall: { box: [9.9, 2.2, 6.2], az: 0, pol: .66 } },
      stats: [['see', 'Khách thấy'], ['kill', 'Rút lại mất'], ['old', 'Số công tắc']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách đưa lên', options: [['no', 'Không nắp'], ['yes', 'Có nắp']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Đưa lên', main: true },
        { type: 'btn', id: 'turn', label: 'Gạt công tắc' },
        { type: 'btn', id: 'later', label: 'Nửa năm sau' },
      ],
      hello: 'Món mới làm xong một nửa. Bấm “Đưa lên” xem khách thấy gì.',
      on(id, v) { if (id === 'mode') { covered = v === 'yes'; k.run(async () => reset()); k.note(covered ? 'Mỗi món có nắp đậy, và một công tắc để chọn mở cho ai.' : 'Món nào lên bàn là khách thấy món đó.'); } if (id === 'go') run(); if (id === 'turn') turn(); if (id === 'later') later(); },
    };
  },
};
