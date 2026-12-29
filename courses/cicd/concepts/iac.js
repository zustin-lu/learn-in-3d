// Khu đất bốn lô: dựng bằng trí nhớ thì mỗi máy một kiểu. Có bản vẽ thì plan chỉ chỗ khác, apply dựng đúng như vẽ, mất máy hay bị sửa lén đều kéo về được.
import { makeNode } from '../world/models.js';

export default {
  real: 'Bản vẽ căn tiệm',
  map: [['Bản vẽ', 'File Terraform'], ['Xem trước sẽ dựng gì, sửa gì', 'terraform plan'], ['Thợ làm theo bản vẽ', 'terraform apply'], ['Ai đó tự sửa, quên ghi lại', 'Drift (thực tế lệch khỏi file)']],
  plain: 'Ông thợ xây tiệm bằng trí nhớ. Tiệm sập, ông về quê rồi, không ai xây lại được y như cũ. Có bản vẽ thì ai cũng xây lại được, giống tới từng cái cửa.',
  kid: ['Nhớ trong đầu rồi thì vẽ ra giấy làm gì ạ?',
    ['Nhớ được hôm nay thôi. Mai ông thợ về quê thì không ai biết cái cửa nằm chỗ nào.', '“À, tờ giấy thì không về quê!”'],
    ['Vì hạ tầng nằm trong Git thì có review, dựng lại được và phát hiện được drift.', '“Đờ-ríp là gì ạ?” Đúng hết, nhưng Na chỉ hỏi cái nhà thôi. Kể chuyện ông thợ về quê đi.'],
    ['Vì có bản vẽ rồi thì cái tiệm tự mọc lên, không cần ai làm mà cũng không tốn tiền.', '“Vẽ nhà là có nhà luôn ạ?” Không. Bản vẽ chỉ nói phải xây gì, vẫn phải có thợ làm theo.']],
  gaps: [
    ['Có người lén sửa cái cửa thì sao?', 'So tiệm với bản vẽ là thấy chỗ lệch. Rồi sửa tiệm về như cũ, hoặc sửa bản vẽ cho đúng.', 'Chọn “Có bản vẽ”, bấm “Dựng tiệm”, “Lén sửa tay”, rồi “Dựng tiệm” lần nữa.'],
    ['Vẽ sai thì thợ cũng xây sai theo ạ?', 'Đúng vậy. Nên phải xem trước thợ định làm gì, có người gật rồi mới cho làm.', 'Chọn “Có bản vẽ”, bấm “Dựng tiệm”.'],
    ['Một bản vẽ xây được mấy cái tiệm?', 'Bao nhiêu cũng được. Tiệm thử với tiệm thật chung một bản vẽ nên giống nhau.'],
  ],
  when: ['Có hai môi trường trở lên cần giống nhau', 'Nhiều người cùng đổi server, mạng, quyền', 'Mất máy là phải dựng lại được thật nhanh'],
  cost: ['Phải học thêm một công cụ như Terraform', 'File state phải giữ kỹ, để nơi chung có khóa', 'Phải bỏ thói quen sửa tay, kể cả lúc vội'],
  numbers: [['Dựng lại bằng trí nhớ', '~3 ngày'], ['Dựng lại từ file', '~vài phút'], ['Lệnh plan đổi hệ thống thật', '0 chỗ, chỉ xem trước']],
  say: 'Server, mạng, database tôi khai báo trong file Terraform và để trong Git. Mỗi thay đổi có plan cho người khác duyệt rồi mới apply. Mất máy thì apply lại, ai sửa tay thì plan chỉ ra chỗ lệch.',
  deep: [
    ['File state dùng để làm gì?', 'Nó ghi khối nào trong file ứng với máy nào ngoài đời. Đừng sửa tay, và để ở backend có hỗ trợ khóa (lock) để hai người không apply cùng một lúc.'],
    ['Biến đánh dấu sensitive thì mật khẩu đã an toàn chưa?', 'Chưa. sensitive chỉ giấu lúc in ra màn hình. Giá trị vẫn nằm dạng chữ thường trong state và file plan, nên phải giữ hai thứ đó như giữ chìa khóa.'],
    ['Plan báo lệch vì có người sửa tay lúc chữa cháy. Làm gì?', 'Thay đổi đó đúng thì ghi vào file cho khớp. Không cần nữa thì apply để kéo về như cũ. Đừng để lệch đó, lần sau không ai dám chạy apply.'],
  ],
  quiz: [
    { q: 'Cần mở thêm một cổng mạng trên production đang quản lý bằng Terraform. Làm sao?', a: ['Vào trang quản trị bấm cho nhanh', 'Sửa file, xem plan, có người duyệt rồi apply', 'Sửa thẳng file state rồi chạy apply'], ok: 1, why: 'Bấm tay là tạo ra chỗ lệch, lần apply sau có thể đóng lại đúng cổng đó. File state thì không sửa tay.' },
    { q: 'Chạy plan mà thấy báo sẽ xóa database. Nên làm gì?', a: ['Dừng lại, tìm xem vì sao file lệch với thực tế', 'Cứ apply, Terraform sẽ tự chép dữ liệu sang', 'Xóa file state để plan hết báo'], ok: 0, why: 'Plan sinh ra để bạn kịp dừng. Dữ liệu đã xóa thì chạy lại file cũng không có lại được.' },
    { q: 'Staging và production lệch nhau 9 cài đặt vì sửa tay. Cách nào bền nhất?', a: ['Ghi 9 chỗ lệch vào tài liệu cho mọi người nhớ', 'Mỗi tháng chép cài đặt từ production sang staging', 'Dựng cả hai từ cùng một bộ file, thôi sửa tay'], ok: 2, why: 'Còn sửa tay thì còn lệch. Chung một bộ file thì chỉ khác ở phần cấu hình bạn cố ý để khác.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, LOT = [[-1.05, -1.05], [.85, -1.05], [2.75, -1.05], [4.75, -1.05]], NAME = ['Máy 1', 'Máy 2', 'Máy 3', 'Database'], HOME = [-2.1, 1.75];
    k.platform(11.8, 6.2, '#dfe0c8', Y);
    k.build(LOT.map(([x, z]) => [G.box(1.65, .06, 1.75, .02), '#c9c6a4', x, Y + .02, z]));
    // Mỗi lô: một kiểu đúng như vẽ, một kiểu do nhớ nhầm hoặc sửa lén
    const right = LOT.map((p, i) => i < 3 ? k.server({ h: 1.6 }) : k.database({ r: .6 })), odd = [k.server({ h: 1.1, w: 1.2, color: C.orange }), k.server({ h: 2, w: .8, color: C.sky }), k.server({ h: 1.3, w: .95, color: C.wood })];
    LOT.forEach(([x, z], i) => { right[i].position.set(x, Y + .05, z); odd[i]?.position.set(x, Y + .05, z); });
    const hitbox = LOT.map(([x, z]) => { const g = k.group(); g.position.set(x, Y, z); return g; });
    const table = makeNode(k, { k: 'iac' }); table.position.set(-4.2, Y, 1.6); table.scale.setScalar(1.1);
    const board = k.build([[G.box(2.7, 1.5, .1, .06), C.wood, 0, 1.55, 0], [G.box(.12, .9, .12, .03), C.woodDark, -1, .45, 0], [G.box(.12, .9, .12, .03), C.woodDark, 1, .45, 0]]); board.position.set(-3.9, Y, -1.7);
    const plan = k.sign('', 2.5, 1.3, { bg: C.blue, fg: '#ffffff', size: .25 }); plan.position.set(-3.9, Y + 1.55, -1.63);
    const mate = k.person(C.navy, { hat: 'hard' }), sneak = k.person(C.mint);
    const tableL = k.explain(table, 'Bản vẽ', () => file ? 'file Terraform nằm trong Git: có lịch sử, có người duyệt.' : 'chưa có. Mọi thứ nằm trong đầu ông thợ.', { y: 1.2 }), mateL = k.explain(mate, 'Thợ', () => file ? 'làm đúng theo bản vẽ, không tự nghĩ thêm.' : 'dựng bằng cách bấm tay từng bước, nhớ gì làm nấy.', { y: 1.5 });
    const tell = i => k.note(`${NAME[i]}: ${!real[i] ? 'lô này đang trống.' : real[i] === 1 ? 'đúng kiểu ban đầu.' : 'khác kiểu ban đầu, mà nhìn ngoài đâu có ai để ý.'}`), lotL = hitbox.map((h, i) => k.label(h, NAME[i], { y: i < 3 ? 2.2 : 1.95, onTap: () => tell(i) }));
    [...right, ...odd].forEach((o, j) => k.tap(o, () => tell(j % 4)));

    // real: 0 trống, 1 đúng kiểu, 2 lệch kiểu
    let file = false, real = [0, 0, 0, 0];
    const show = i => { right[i].visible = real[i] === 1; if (odd[i]) odd[i].visible = real[i] === 2; [right[i], odd[i]].forEach(o => { if (o) { k.state(o, null); o.rotation.z = 0; o.position.x = LOT[i][0]; } }); lotL[i].text(real[i] ? NAME[i] : 'Trống').cls(real[i] ? '' : 'off'); };
    const count = () => { const n = real.filter(Boolean).length; k.stat('n', n + '/4', n > 3 ? 'good' : n ? 'warn' : ''); };
    const base = () => { real.forEach((r, i) => show(i)); mate.position.set(HOME[0], Y, HOME[1]); mate.rotation.y = .5; sneak.visible = false; k.state(table, file ? null : 'ghost'); tableL.text(file ? 'Bản vẽ' : 'Chưa có bản vẽ').cls(file ? '' : 'off'); mateL.text('Thợ').cls(''); plan.set(file ? 'plan\nchưa chạy' : 'trí nhớ của\nông thợ', file ? C.blue : C.woodDark); count(); k.stat('time', '–'); k.stat('diff', real.some(Boolean) ? '?' : '–'); };
    const walk = (p, i, ms = 420) => k.move(p, { x: LOT[i][0] - .3, z: 1.35 }, ms), put = (i, v) => { real[i] = v; show(i); k.pop(v === 1 ? right[i] : odd[i]); k.puff([LOT[i][0], .5, LOT[i][1] + .6], { n: 9, color: v === 1 ? C.mint : C.orange }); count(); };
    const build = () => k.run(async () => {
      base(); const add = [0, 1, 2, 3].filter(i => !real[i]), fix = [0, 1, 2].filter(i => real[i] === 2);
      if (!file) {
        if (!add.length) { k.shake(mate); k.note(fix.length ? 'Đủ máy rồi, nhưng máy nào mới đúng thì không ai biết. Không có gì để so.' : 'Đủ máy rồi.', 'bad'); return; }
        const again = add.length < 4; k.note(again ? 'Dựng lại máy đã mất. Hồi đó bấm những gì ta?' : 'Bấm từng bước trên trang quản trị, nhớ tới đâu làm tới đó.');
        for (const i of add) { await walk(mate, i); mateL.text('Nhớ mang máng').cls('yel'); await k.shake(mate, 420, .06); put(i, i === 3 || (i === 0 && !again) ? 1 : 2); await k.wait(180); } k.stat('time', '~3 ngày', 'bad'); k.stat('diff', '?', 'bad'); await k.wait(300);
        k.note(again ? 'Dựng lại được, nhưng khác máy cũ. Khác chỗ nào thì chịu.' : 'Ba máy đáng lẽ y hệt nhau mà ra ba kiểu. Thử “Làm mất một máy” xem.', 'bad'); return;
      }
      k.note('Plan: so bản vẽ với đời thật. Mới xem trước, chưa đụng vào đâu.'); await k.wait(500);
      if (!add.length && !fix.length) { plan.set('plan\nkhông có gì\nphải đổi', C.mint); k.stat('diff', '0', 'good'); k.note('Đời thật khớp hẳn bản vẽ. Chạy lại bao nhiêu lần cũng vậy.', 'good'); return; }
      plan.set(['plan', add.length ? `+ dựng mới: ${add.length}` : '', fix.length ? `~ sửa lại: ${fix.length}` : ''].filter(Boolean).join('\n'), C.blue); k.pop(plan); add.forEach(i => { right[i].visible = true; k.state(right[i], 'ghost'); lotL[i].text('+ ' + NAME[i]).cls('good'); }); fix.forEach(i => { k.state(odd[i], 'hot'); k.shake(odd[i], 500, .05); lotL[i].text('~ lệch').cls('hot'); }); k.stat('diff', add.length + fix.length, fix.length ? 'bad' : 'warn'); await k.wait(1700);
      k.note('Có người đọc plan rồi gật. Giờ mới apply.'); await k.wait(500); for (const i of [...add, ...fix]) { await walk(mate, i, 280); put(i, 1); await k.wait(160); }
      plan.set('apply\nxong, đã khớp', C.mint); k.stat('time', '~vài phút', 'good'); k.stat('diff', '0', 'good'); await k.wait(250); k.note(fix.length ? 'Chỗ sửa lén bị kéo về đúng bản vẽ. Muốn đổi thật thì sửa file.' : add.length < 4 ? 'Máy mới giống hệt máy đã mất, vì cùng một bản vẽ.' : 'Ba máy giống hệt nhau. Giờ thử “Làm mất một máy” rồi dựng lại.', 'good');
    });
    const lose = () => k.run(async () => {
      base(); const i = [0, 1, 2].find(j => real[j]); if (i == null) { k.note('Chưa có máy nào để mất. Bấm “Dựng tiệm” trước.'); return; } const o = real[i] === 1 ? right[i] : odd[i]; real[i] = 0;
      k.state(o, 'dead'); lotL[i].text('Hỏng ổ cứng').cls('hot'); k.shake(o, 400); k.puff([LOT[i][0], 1.4, LOT[i][1]], { n: 14, color: [C.dark, C.steel], g: -.5, grow: true }); await k.wait(700); await k.move(o, { rz: -1.45 }, 450, k.ease.in); await k.wait(250); show(i); count(); k.note(file ? `${NAME[i]} mất rồi. Bản vẽ vẫn còn, bấm “Dựng tiệm”.` : `${NAME[i]} mất rồi, và không ai ghi lại nó được cài thế nào. Bấm “Dựng tiệm”.`, file ? '' : 'bad');
    });
    const tamper = () => k.run(async () => {
      base(); const i = [1, 2, 0].find(j => real[j] === 1); if (i == null) { k.note(real.some(Boolean) ? 'Máy nào cũng lệch cả rồi, sửa thêm cũng không ai nhận ra.' : 'Chưa có máy nào để sửa. Bấm “Dựng tiệm” trước.', real.some(Boolean) ? 'bad' : ''); return; } real[i] = 2;
      sneak.position.set(5.2, Y, 2.1); sneak.rotation.y = -2.6; sneak.visible = true; k.note('Nửa đêm có sự cố, An vào sửa thẳng trên máy cho nhanh.'); await k.move(sneak, { x: LOT[i][0] + .45, z: .55 }, 700); await k.shake(sneak, 450, .05); show(i); k.pop(odd[i]); k.puff([LOT[i][0], 1.3, -.8], { n: 10, color: C.yellow }); await k.wait(250); await k.move(sneak, { x: 5.2, z: 2.1 }, 600);
      k.note(file ? 'An quên ghi lại. Bấm “Dựng tiệm”, plan sẽ chỉ ra chỗ lệch.' : 'An quên ghi lại. Từ giờ không ai biết máy này khác hai máy kia.', file ? '' : 'bad');
    });
    base();

    return {
      fit: { center: [-.1, 1, -.1], box: [11.2, 2.7, 5.5], az: .12, pol: 1, tall: { box: [11.3, 2.6, 5.4], az: 0, pol: .86 } },
      stats: [['time', 'Dựng mất'], ['n', 'Đang chạy'], ['diff', 'Khác bản vẽ']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách dựng', options: [['hand', 'Bấm tay'], ['file', 'Có bản vẽ']], value: 'hand' },
        { type: 'btn', id: 'go', label: 'Dựng tiệm', main: true },
        { type: 'btn', id: 'lose', label: 'Làm mất một máy' },
        { type: 'btn', id: 'sneak', label: 'Lén sửa tay' },
      ],
      hello: 'Khu đất còn trống. Bấm “Dựng tiệm” xem ông thợ dựng ba máy bằng trí nhớ.',
      on(id, v) { if (id !== 'mode') return ({ go: build, lose, sneak: tamper })[id](); file = v === 'file'; real = [0, 0, 0, 0]; k.run(async () => base()); k.note(file ? 'Máy móc viết hết ra file. Thợ chỉ việc làm theo.' : 'Bấm tay từng bước, không ghi lại gì.'); },
    };
  },
};
