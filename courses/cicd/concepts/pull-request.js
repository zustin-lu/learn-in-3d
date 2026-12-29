// Cái cửa trước nhánh chính: lỗi nào máy bắt được, lỗi nào chỉ người đọc mới thấy, và thay đổi to thì sao.
import { makeNode } from '../world/models.js';
// Số thứ tự cũng là loại lỗi: 1 = máy bắt được, 2 = chỉ người đọc thấy, 3 = có cả hai
const NAME = ['Đổi màu nút', 'Quên một dấu ngoặc', 'Giảm giá trừ hai lần', '2.000 dòng một lượt'];

export default {
  real: 'Cửa vào sổ chung',
  map: [['Đưa tờ nháp ở cửa', 'Pull request'], ['Máy nướng thử tờ nháp', 'Status check (CI)'], ['Bạn cùng nhóm đọc lại', 'Review và approve'], ['Cửa khóa tới khi đủ hai đèn', 'Nhánh được bảo vệ']],
  plain: 'Muốn thêm món vào sổ chung thì không tự chép vào. Bạn đưa tờ nháp ở cửa: máy nướng thử xem có khét không, rồi một bạn khác đọc xem có viết nhầm không. Đủ hai cái gật đầu mới được chép.',
  kid: ['Máy nướng thử rồi, sao còn cần người đọc ạ?',
    ['Máy biết bánh có khét không, chứ đâu biết bạn ghi giá mười đồng thành một đồng.', '“Vậy là bán lỗ mà máy vẫn khen ngon!”'],
    ['Vì test chỉ phủ các trường hợp đã viết, còn reviewer bắt lỗi logic nghiệp vụ.', '“Lô-gíc nghiệp vụ là món gì ạ?” Đúng, mà Na không hiểu. Kể chuyện ghi nhầm giá bánh đi.'],
    ['Vì cái máy hay làm biếng, có người đứng canh bên cạnh nó mới chịu nướng thử.', '“Máy cũng biết làm biếng ạ?” Không. Máy chỉ biết thử những gì mình dạy, còn đúng ý hay không thì phải có người đọc.']],
  gaps: [
    ['Tờ nháp dài hai ngàn dòng thì sao?', 'Người đọc mỏi mắt, lướt qua rồi gật. Nên chia ra, mỗi tờ một việc nhỏ, mới được đọc thật.', 'Chọn “CI + người đọc” và “2.000 dòng”, bấm “Gửi thay đổi”.'],
    ['Gấp quá, cho mình chép thẳng một lần được không?', 'Đừng. Lúc gấp là lúc dễ ghi nhầm nhất. Cứ qua cửa, chỉ nhờ bạn kia đọc tờ của mình trước.', 'Chọn “Đẩy thẳng”, bấm “Gửi thay đổi”.'],
    ['Bạn đọc bận cả ngày thì mình ngồi chờ ạ?', 'Cả nhóm hẹn nhau: thấy tờ nháp là đọc trong ngày. Tờ ngắn thì đọc vài phút, ít ai ngại.'],
  ],
  when: ['Từ hai người trở lên cùng sửa một kho code', 'Nhánh chính lúc nào cũng phải chạy được', 'Sau này cần biết ai đã xem và vì sao đổi'],
  cost: ['Phải chờ: CI vài phút, người đọc có khi vài giờ', 'Pull request to thì người ta duyệt cho có', 'Đọc code là việc thật, phải chừa giờ cho nó'],
  numbers: [['CI trên pull request', 'tối đa ~10 phút'], ['Người khác duyệt', 'ít nhất 1 người'], ['Từ lúc tách nhánh tới lúc gộp', 'tối đa ~2 ngày']],
  say: 'Code vào main đều qua pull request: CI phải xanh và có ít nhất một người khác duyệt. Máy lo chuyện có chạy không, người lo chuyện có đúng ý và dễ hiểu không. Tôi giữ pull request nhỏ để nó được đọc thật.',
  deep: [
    ['Khóa nhánh chính trên GitHub thế nào?', 'Đặt luật bảo vệ nhánh (branch protection hoặc ruleset): status check phải đạt và đủ số người duyệt thì mới gộp được. Có thể đòi thêm: có commit mới thì lời duyệt cũ hết hiệu lực.'],
    ['Hai pull request đều xanh, gộp xong main lại đỏ. Vì sao?', 'Mỗi cái được thử với main cũ, chưa ai thử hai cái chung với nhau. Bắt nhánh cập nhật theo main trước khi gộp (CI phải chạy nhiều hơn), hoặc dùng merge queue.'],
    ['Để sếp hay một hội đồng duyệt thì có an toàn hơn không?', 'DORA không thấy vậy: duyệt nặng từ bên ngoài làm chậm việc ra bản mà không có bằng chứng là bớt lỗi. Người cùng nhóm đọc ngay lúc đang làm là tốt nhất.'],
  ],
  quiz: [
    { q: 'Pull request 1.800 dòng được duyệt sau 2 phút với đúng một câu “ok nha”. Nên làm gì?', a: ['Đòi thêm hai người duyệt cho chắc', 'Không sao, CI xanh là đủ rồi', 'Chia thành nhiều pull request nhỏ'], ok: 2, why: 'Hai phút thì chưa ai đọc cả. Thêm người duyệt chỉ thêm người lướt. Nhỏ lại thì mới có người đọc thật.' },
    { q: 'Code giảm giá trừ tiền hai lần. Chưa có test nào cho chỗ đó nên CI xanh. Ai còn cơ hội bắt được?', a: ['Người đọc pull request', 'Máy CI, nếu cho chạy lại', 'Không ai, phải chờ khách báo'], ok: 0, why: 'Chạy lại vẫn là những bài test đó. Người đọc mới thấy phép trừ thừa. Bắt được rồi thì viết thêm test cho đúng lỗi này.' },
    { q: 'CI báo đỏ trên pull request, vậy mà nút gộp vẫn bấm được. Thiếu cái gì?', a: ['Thiếu máy CI chạy nhanh hơn', 'Chưa bắt buộc CI đạt mới được gộp', 'Thiếu người canh nút gộp'], ok: 1, why: 'CI chỉ báo kết quả. Muốn nó chặn thật thì phải đặt luật cho nhánh chính: check này không đạt là không gộp.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, PZ = .35, HOME = [-3.35, PZ], STOP = [-.85, PZ];
    k.platform(11.4, 6.2, '#f1e2c8', .14);
    const me = k.person(C.sky), lap = k.laptop(); me.position.set(-4.75, Y, PZ - .1); me.rotation.y = 1.2; lap.scale.setScalar(.7); lap.position.set(-4.2, Y, PZ + .85); lap.rotation.y = -1.2;
    k.explain(me, 'Bình', 'viết xong thay đổi và muốn đưa vào nhánh chính.', { y: 1.3 });
    // Cửa gộp: thanh chắn nâng lên được, hai đèn trên xà
    const gate = k.build([[G.box(1.2, .1, 2.9, .05), '#fffdf7', 0, .05, 0], [G.box(.3, 1.95, .3, .05), C.white, 0, 1.05, -1.15], [G.box(.3, 1.95, .3, .05), C.white, 0, 1.05, 1.15], [G.box(.42, .4, 2.8, .08), C.blue, 0, 2.18, 0], [G.box(.5, .7, .5, .06), C.navy, 0, .45, -1.15]]); 
    const bar = k.build([[G.box(.13, .13, 1.9, .03), C.red, 0, 0, .95], ...[.4, .95, 1.5].map(z => [G.box(.14, .14, .28, .03), '#ffffff', 0, 0, z])]); bar.position.set(0, .85, -.95);
    const lamps = [-.6, .6].map(z => { const m = k.mesh(G.sph(.21), C.steel, { emissive: '#000000', glow: .5 }); m.position.set(0, 2.52, z); return m; });
    const door = k.group(gate, bar, ...lamps); door.position.set(1.25, Y, PZ); door.rotation.y = -.62;
    const light = (i, c) => { lamps[i].material.color.set(c || C.steel); lamps[i].material.emissive.set(c || '#000000'); };
    const gateL = k.explain(door, 'Cửa gộp', () => mode ? 'chỉ mở khi đủ đèn xanh. Mỗi đèn là một điều kiện phải đạt.' : 'chưa dựng. Ai cũng đẩy thẳng vào nhánh chính được.', { y: 3.1 });
    const ci = makeNode(k, { k: 'ci' }), gear = ci.userData.spin; ci.position.set(-2.55, Y, -1.8);
    const ciL = k.explain(ci, 'Máy CI', 'build và test từng thay đổi. Nó chỉ bắt được lỗi đã có test.', { y: 1.95 });
    const an = k.person(C.pink), lens = k.build([[G.torus(.24, .045), C.steel, 0, 0, 0, { f: 'metal' }], [G.cyl(.22, .22, .02, 24), C.sky, 0, 0, 0, { rx: 1.57, f: 'glass' }], [G.cyl(.04, .05, .36, 10), C.red, 0, -.4, 0]]), reader = k.group(an, lens); lens.position.set(.34, .78, .3); reader.position.set(-.55, Y, -1.5); reader.scale.setScalar(1.25);
    const anL = k.explain(reader, 'An đọc', 'soi chuyện máy không biết: có đúng ý khách không, có dễ hiểu không.', { y: 1.45 });
    // Nhánh chính và những người đang dùng nó
    const repo = makeNode(k, { k: 'repo' }); repo.position.set(3.95, Y, -1.5);
    const pad = k.build([[G.box(3, .1, 1.1, .05), '#fffdf7', 0, .05, 0]]); pad.position.set(3.75, Y, PZ);
    const repoL = k.explain(repo, 'Nhánh chính', 'bản chung. Hỏng ở đây là cả nhóm lấy phải bản hỏng.', { y: 2.4 });
    const team = k.crowd(4, [C.mint]), crew = c => { for (let i = 0; i < 4; i++) team.color(i, c || [C.mint, C.yellow, C.purple, C.orange][i]); }; for (let i = 0; i < 4; i++) team.set(i, 2.7 + i * .68, 2.3 + (i % 2) * .2, 0, .85, Y);
    const box = [0, 1, 2, 3].map(() => k.build([[G.box(.74, .6, .74, .05), C.wood, 0, .3, 0], [G.box(.17, .61, .75, .02), '#ffffff', 0, .3, 0], [G.box(.4, .26, .02, .01), C.paper, 0, .32, .38]], 'pr-box')), tag = k.label(box[0], '', { y: .75 }).show(false);

    let mode = 0, big = false, spin = 0;
    const slot = i => i > 2 ? 3.7 : 2.85 + i * .9, size = i => i > 2 ? 1.8 : 1.12;
    const reset = () => {
      spin = 0; box.forEach((b, i) => { b.position.set(HOME[0], Y, PZ); b.scale.setScalar(1e-4); k.state(b, null); }); light(0); light(1); lamps[1].visible = mode === 2; lamps[0].visible = mode > 0; bar.visible = mode > 0; bar.rotation.x = 0; crew(); tag.show(false);
      k.state(gate, mode ? null : 'ghost'); gateL.text(mode ? 'Cửa gộp' : 'Chưa có cửa').cls(mode ? '' : 'off'); k.state(ci, null); ciL.text('Máy CI').cls(''); reader.visible = mode === 2; anL.show(mode === 2).text('An đọc').cls(''); k.state(repo, null); repoL.text('Nhánh chính').cls('');
      reader.position.y = Y; k.stat('leak', '–'); k.stat('wait', '–'); k.stat('main', 'xanh');
    };
    const go = (b, [x, z], ms = 520, y = Y) => k.hop(b, { x, y, z }, .45, ms);
    const back = async (b, note) => { k.state(b, 'hot'); k.note(note, 'bad'); await k.wait(650); await go(b, HOME, 450); k.shake(me, 350); await k.wait(400); k.state(b, null); await go(b, STOP, 480); };
    const ask = async (i, L, name, ok) => { light(i, C.yellow); L.text(name + '…').cls('yel'); if (i) k.hop(reader, { x: reader.position.x }, .16, 380); else spin = 1; await k.wait(big && i ? 900 : 480); spin = 0; light(i, ok ? C.mint : C.red); L.text(ok ? (i ? big ? '“ok nha”' : 'An: duyệt' : 'CI xanh') : (i ? 'An: khoan!' : 'CI đỏ')).cls(ok ? 'good' : 'hot'); };

    const send = () => k.run(async () => {
      reset(); let leak = 0; const list = big ? [3] : [0, 1, 2];
      k.note(mode ? big ? 'Một pull request 2.000 dòng, bên trong có hai lỗi.' : 'Ba thay đổi, từng cái đứng chờ ở cửa.' : 'Ba thay đổi đi thẳng vào nhánh chính, không ai hỏi gì.'.replace('Ba thay đổi đi', big ? 'Cả 2.000 dòng đi' : 'Ba thay đổi đi'));
      for (const i of list) {
        const b = box[i]; let bug = i; tag.target = b; tag.y = .75 * size(i); tag.text(NAME[i]).cls('').show(true); await k.move(b, { s: size(i) }, 260, k.ease.back); await go(b, STOP);
        if (mode) {
          await ask(0, ciL, 'CI thử', !(bug & 1));
          if (bug & 1) { await back(b, 'CI đỏ ngay ở cửa. Nhánh chính không hề hấn gì, Bình sửa rồi gửi lại.'); bug &= 2; await ask(0, ciL, 'CI thử', true); k.note('Sửa xong, đèn CI xanh.'); } else if (i === 2 && mode === 1) k.note('CI xanh, mà không ai đọc. Cửa mở luôn.');
          if (mode === 2) { const miss = big || !bug; if (bug || big) k.note(big ? 'An mở ra: 2.000 dòng. Lướt vài trang, mỏi mắt, gật.' : 'CI xanh, nhưng An đọc thấy: giảm giá bị trừ tới hai lần!'); await ask(1, anL, 'An đọc', miss); if (!miss) { await back(b, 'Test chưa có bài nào cho chỗ này. Người đọc mới thấy.'); bug = 0; await ask(1, anL, 'An đọc', true); } }
          await k.move(bar, { rx: -1.3 }, 240);
        }
        await go(b, [slot(i), PZ], 620, Y + .1); tag.show(false);
        if (bug) { leak += (bug & 1) + (bug >> 1); k.state(b, 'hot'); k.stat('leak', leak, 'bad'); k.puff([slot(i), 1, PZ], { color: C.red, n: 8 }); }
        if (mode) { light(0); light(1); ciL.text('Máy CI').cls(''); anL.text('An đọc').cls(''); await k.move(bar, { rx: 0 }, 180); }
      }
      k.stat('wait', !mode ? 'không' : mode === 1 ? '~5 phút' : big ? '~4 ngày' : '~vài giờ', mode === 2 && big ? 'bad' : ''); await k.wait(350);
      if (!mode) { await ask(0, ciL, 'CI thử', false); k.state(ci, 'hot'); k.state(repo, 'hot'); repoL.text('Đỏ, cả nhóm kẹt').cls('hot'); crew(C.red); k.stat('main', 'đỏ', 'bad'); k.note('CI có báo đỏ, nhưng 5 phút sau. Cả nhóm đã lấy bản hỏng về máy rồi.', 'bad'); return; }
      if (leak) { repoL.text('Bán lỗ, không ai hay').cls('hot'); k.stat('main', 'xanh giả', 'bad'); k.note(mode === 1 ? 'Máy chặn được dấu ngoặc, nhưng để lọt phép trừ hai lần: chưa có test nào cho nó.' : 'Có người duyệt mà lỗi vẫn lọt. Thay đổi quá to thì chẳng ai đọc nổi.', 'bad'); return; }
      k.stat('leak', 0, 'good'); k.stat('main', 'xanh', 'good'); repoL.text('Nhánh chính: xanh').cls('good'); k.puff([3.8, 1.5, PZ], { n: 20, color: [C.mint, C.yellow] }); k.note('Máy bắt lỗi chạy, người bắt lỗi ý. Phải chờ thêm một chút, đổi lại không ai bị kẹt.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.3, .3], box: [11, 3.4, 5.2], az: .16, pol: 1.02, tall: { box: [11, 3.2, 5.2], az: .06, pol: .95 } },
      stats: [['leak', 'Lỗi lọt vào'], ['wait', 'Chờ để gộp'], ['main', 'Nhánh chính']],
      controls: [
        { type: 'seg', id: 'mode', options: [['0', 'Đẩy thẳng'], ['1', 'Chỉ CI'], ['2', 'CI + người đọc']], value: '0' },
        { type: 'btn', id: 'go', label: 'Gửi thay đổi', main: true },
        { type: 'seg', id: 'big', label: 'Cỡ thay đổi', options: [['no', 'Ba cái nhỏ'], ['yes', '2.000 dòng']], value: 'no' },
      ],
      hello: 'Bình có ba thay đổi, hai cái có lỗi. Bấm “Gửi thay đổi” xem lỗi nào lọt.',
      on(id, v) {
        if (id === 'go') return send();
        if (id === 'mode') mode = +v; else big = v === 'yes';
        k.run(async () => reset()); k.note(id === 'big' ? (big ? 'Gom hết vào một lần gửi 2.000 dòng.' : 'Mỗi lần gửi đúng một việc nhỏ.') : ['Ai cũng tự đẩy vào nhánh chính.', 'Dựng cửa, máy CI giữ khóa: đỏ thì không mở.', 'Đủ hai đèn mới mở: máy thử xong và An đọc xong.'][mode]);
      },
      tick(dt) { gear.rotation.y += dt * (spin ? 10 : .5); },
    };
  },
};
