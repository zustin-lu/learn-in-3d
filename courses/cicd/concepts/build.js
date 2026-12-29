// Hai căn bếp: bếp của An có sẵn lọ vani mà quên ghi, bếp trống chỉ có đúng thứ trong danh sách. Thiếu gì lộ ra ở đâu?
import { makeNode } from '../world/models.js';

export default {
  real: 'Nướng ở bếp trống',
  map: [['Bếp nhà An, tủ đầy đồ riêng', 'Laptop của lập trình viên'], ['Bếp trống, lần nào cũng dọn sạch', 'Máy build sạch'], ['Danh sách nguyên liệu', 'File khai báo thư viện'], ['Ghi rõ nhãn và số của từng lọ', 'Lockfile khóa phiên bản']],
  plain: 'An nướng ở nhà thì ngon, vì tủ nhà An có sẵn lọ vani mà An quên ghi vào giấy. Sang bếp trống, làm đúng theo giấy, thiếu lọ nào là biết liền, trước khi khách ăn.',
  kid: ['Bếp nhà An nướng ngon rồi, sao phải nướng lại ở bếp trống ạ?',
    ['Để biết tờ giấy ghi đủ chưa. Tủ nhà An có sẵn đồ nên giấu mất chỗ thiếu.', '“Như đi dã ngoại mới biết quên muỗng!”'],
    ['Vì build trên runner sạch thì dependency nào chưa khai báo sẽ lộ ra ngay.', '“Đi-pen là bút ạ?” Đúng, mà toàn tên gọi. Kể chuyện lọ vani trong tủ nhà An đi.'],
    ['Vì bếp trống nóng hơn bếp có nhiều đồ, nên bánh chín nhanh và ngon hơn.', '“Vậy nhà An dọn tủ là được ạ?” Không phải chuyện nóng. Bếp trống để lộ ra món bị quên ghi.']],
  gaps: [
    ['Nhà An nướng được, sao ra quầy lại hỏng?', 'Vì quầy không có lọ vani của nhà An. An quên ghi nên không ai biết mà mang theo.', 'Chọn “Máy của An” và “Quên ghi vani”, bấm “Build”.'],
    ['Sao không chép luôn cả tủ nhà An ra quầy?', 'Vì tủ có cả trăm thứ, không ai biết món nào cần. Ghi ra giấy thì ai cũng làm lại được.'],
    ['Ghi tên vani là đủ rồi, cần gì ghi cả số?', 'Chưa đủ. Chỗ bán đổi loại vani mới là bánh đổi vị. Ghi cả số thì lần nào cũng lấy đúng loại đó.', 'Chọn “Máy sạch” và “Chỉ ghi tên”, bấm “Build” hai lần.'],
  ],
  when: ['Ngay khi có người thứ hai cùng sửa code', 'App dùng thư viện bên ngoài', 'Cần dựng lại đúng bản cũ để tìm lỗi'],
  cost: ['Làm lại từ đầu thì chậm hơn, sau này phải thêm cache', 'Phải khai báo đủ, không được cài tay cho nhanh', 'Cần người chăm máy build để nó không cũ đi'],
  numbers: [['Cả build lẫn test nên dưới', '~10 phút'], ['Mỗi job trên GitHub Actions', '1 máy ảo mới'], ['Đồ cài tay trên máy build', '0']],
  say: 'Tôi build trên máy sạch, chỉ từ những gì có trong Git, và cài thư viện đúng theo lockfile. Thiếu gì thì hỏng ngay ở bước build, không đợi tới khách.',
  deep: [
    ['Vì sao máy build nên dùng npm ci?', 'Nó cần có sẵn lockfile, xóa node_modules cũ rồi cài lại từ đầu, và báo lỗi nếu lockfile lệch với package.json. Nó không bao giờ tự sửa hai file đó.'],
    ['Máy build có thật sự sạch không?', 'Với GitHub Actions, mỗi job chạy trên một máy ảo mới (riêng loại máy một CPU thì chạy trong container). Máy tự nuôi (self-hosted) dùng đi dùng lại thì phải tự lo dọn đồ cũ.'],
    ['Vì sao chỉ build một lần rồi dùng lại bản đó?', 'Build lại cho từng nơi thì có thể ra hai bản khác nhau. Build một lần, thử đúng bản đó rồi đưa chính nó lên production.'],
  ],
  quiz: [
    { q: 'App chạy trên laptop của An, lên server báo thiếu thư viện. Cách nào chặn được từ gốc?', a: ['Build trên máy sạch, chỉ theo file khai báo', 'Cài tay thư viện đó lên server cho xong', 'Nhờ An build giùm mỗi khi cần ra bản'], ok: 0, why: 'Máy sạch không có đồ riêng của ai, thiếu gì là báo ngay. Hai cách kia chỉ dời lần hỏng sang hôm khác.' },
    { q: 'Code không đổi. Hôm qua build được, hôm nay hỏng vì một thư viện vừa ra bản mới. Thiếu gì?', a: ['Một máy build mạnh hơn', 'Lockfile ghi đúng số phiên bản', 'Một người canh máy mỗi sáng'], ok: 1, why: 'Khóa phiên bản thì lần nào cũng cài đúng những thư viện đó. Muốn nâng cấp thì đổi lockfile có chủ ý.' },
    { q: 'Máy build báo thiếu thư viện X. Bình cài tay X lên máy build cho nhanh. Rồi sao?', a: ['Không sao, máy build có X là đủ rồi', 'Build chậm hẳn đi vì máy có thêm X', 'Đổi sang máy build khác là lại thiếu X'], ok: 2, why: 'Máy build lại thành “máy của Bình”. Phải ghi X vào file khai báo, để máy nào cũng cài được.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, ITEM = [['bột', C.white], ['trứng', C.yellow], ['sữa', C.sky], ['vani', C.purple]], Z = [-1.65, 1.6], OX = 1.05;
    k.platform(10.6, 6.8, '#f1e2c8', Y);
    // Danh sách khai báo
    const board = k.build([[G.box(1.9, 2.5, .1, .06), C.wood, 0, 1.6, 0], [G.box(1.72, 2.32, .04, .03), C.paper, 0, 1.6, .05], [G.box(.12, .5, .12, .03), C.woodDark, -.6, .25, 0], [G.box(.12, .5, .12, .03), C.woodDark, .6, .25, 0], [G.box(.6, .16, .16, .04), C.navy, 0, 2.86, .03]]), row = [0, 1, 2, 3].map(i => { const s = k.sign('', 1.56, .42, { size: .27 }); s.position.set(0, 2.42 - i * .52, .09); return s; }), list = k.group(board, ...row); list.position.set(-4.15, Y, -.6);
    k.explain(list, 'File khai báo', () => lock === 'no' ? 'An dùng vani mà quên ghi. Tờ giấy này nói thiếu, nhưng không ai biết.' : lock === 'name' ? 'có tên vani nhưng không có số, nên lấy loại nào cũng được.' : 'lockfile ghi cả số phiên bản, lần nào cũng lấy đúng loại đó.', { y: 3.15 });
    // Hai bếp: tủ 4 ngăn + lò
    const kit = Z.map((z, i) => { const sh = k.build([[G.box(2.2, .1, .7, .03), i ? C.white : C.wood, 0, .5, 0], [G.box(2.2, .1, .7, .03), i ? C.white : C.wood, 0, .08, 0], [G.box(2.2, 1.15, .06, .02), i ? C.steel : C.woodDark, 0, .62, -.34], [G.box(.08, 1.1, .7, .02), i ? C.white : C.wood, -1.08, .58, 0], [G.box(.08, 1.1, .7, .02), i ? C.white : C.wood, 1.08, .58, 0]]), ov = makeNode(k, { k: 'build' }); sh.position.set(-1.35, Y, z); ov.position.set(OX, Y, z); ov.scale.setScalar(.88); return { sh, ov, z }; });
    const junk = k.build([[G.cyl(.13, .13, .26, 14), C.red, -.85, .26, 0], [G.box(.3, .24, .3, .04), C.orange, -.4, .25, 0], [G.cyl(.1, .15, .3, 14), '#86bf92', .05, .28, 0], [G.box(.26, .3, .24, .03), C.pink, .45, .28, 0], [G.cyl(.14, .14, .2, 14), C.navy, .85, .23, 0]]); junk.position.set(-1.35, Y, Z[0]);
    const kitL = kit.map((q, i) => { const n = ['Máy của An', 'Máy sạch'][i]; k.tap(q.ov, () => k.note(i ? 'Lò ở máy sạch: chỉ nướng bằng thứ vừa lấy theo danh sách.' : 'Lò của An: thiếu món nào thì vô tình lấy luôn trong tủ.')); return k.explain(q.sh, n, i ? 'trống trơn trước mỗi lần build. Chỉ có đúng thứ nằm trong danh sách.' : 'tủ đầy đồ cài từ tháng trước. Có sẵn vani nên An không thấy mình quên ghi.', { y: 1.55, x: -.1 }); });
    const jar = ITEM.map(([n, c]) => { const j = k.build([[G.cyl(.19, .19, .36, 18), c, 0, .18, 0], [G.cyl(.15, .15, .1, 16), C.woodDark, 0, .4, 0], [G.box(.24, .14, .02, .01), '#fffdf7', 0, .19, .185]]); k.tap(j, () => k.note(`Lọ ${n}: một thư viện app cần. Thiếu nó thì build không ra, hoặc ra mà chạy lỗi.`)); return j; });
    const old = k.build([[G.cyl(.19, .19, .36, 18), C.purple, 0, .18, 0], [G.cyl(.15, .15, .1, 16), C.woodDark, 0, .4, 0], [G.box(.24, .14, .02, .01), '#fffdf7', 0, .19, .185]]); old.position.set(-.55, Y + .55, Z[0]);
    const oldL = k.explain(old, 'Vani có sẵn', 'An cài từ tháng trước rồi quên. Đây là thứ chỉ máy An mới có.', { y: .62, x: .25 });
    // Quầy và khách
    const sv = makeNode(k, { k: 'server' }), guests = k.crowd(4, [C.yellow, C.pink, C.sky, C.white]), cake = [C.pink, C.yellow].map(c => k.cake(c)); sv.position.set(3.95, Y, -1.75); k.build([[G.box(2.4, .62, .9, .05), C.woodDark, 0, .31, 0], [G.box(2.6, .1, 1.05, .04), C.wood, 0, .66, 0]]).position.set(3.95, Y, -.15);
    const svL = k.explain(sv, 'Server', 'chỉ có những gì đi kèm bản build. Không có đồ riêng của An.', { y: 2.15 });

    let clean = false, lock = 'no', n = 0;
    const slot = i => [-2.15 + i * .53, Y + .55, Z[clean ? 1 : 0]];
    const paint = c => { for (let i = 0; i < 4; i++) guests.color(i, c || [C.yellow, C.pink, C.sky, C.white][i]); };
    const reset = () => { ITEM.forEach(([t], i) => { const s = lock === 'lock' ? ` ${['1.0', '3.2', '1.4', '2.1'][i]}` : ''; row[i].set(i === 3 && lock === 'no' ? '?' : t + s, i === 3 && lock === 'no' ? '#eadfc6' : '#fffdf7'); jar[i].visible = false; jar[i].scale.setScalar(1); }); kit.forEach((q, i) => { const on = clean === !!i; [q.sh, q.ov].forEach(o => k.state(o, on ? null : 'dim')); kitL[i].show(on); }); k.state(junk, clean ? 'dim' : null); k.state(old, clean ? 'dim' : null); oldL.show(!clean); cake.forEach(c => { c.visible = false; k.state(c, null); }); for (let i = 0; i < 4; i++) guests.set(i, 3 + i * .62, 1.55 + (i % 2) * .5, Math.PI, .9, Y); paint(); k.state(sv, null); svL.text('Server').cls(''); k.stat('b', '–'); k.stat('at', '–'); k.stat('u', '–'); };
    const build = () => k.run(async () => {
      reset(); n++; const need = lock === 'no' ? 3 : 4, z = Z[clean ? 1 : 0], ov = kit[clean ? 1 : 0].ov, fresh = lock === 'name' && clean && n % 2 === 0, c = cake[fresh ? 1 : 0];
      k.note(clean ? 'Máy sạch, tủ trống. Lấy từng món theo danh sách.' : 'Trên máy An: lấy theo danh sách, còn lại có sẵn trong tủ.');
      for (let i = 0; i < need; i++) { if (!clean && i === 3) break; const j = jar[i]; j.position.set(-4.15, Y + 2.3 - i * .52, -.4); j.visible = true; const [x, y, zz] = slot(i); await k.hop(j, { x, y, z: zz }, .6, 420); if (i === 3) { k.note(lock === 'lock' ? 'Có số rồi: lấy đúng vani 2.1, không lấy loại khác.' : fresh ? 'Kho vừa ra vani 3.0. Danh sách không ghi số nên máy lấy loại mới.' : 'Danh sách chỉ ghi “vani”, lần này lấy được loại 2.1.'); await k.wait(1100); } }
      k.shake(ov, 900, .04); await k.wait(300);
      if (clean && lock === 'no') { await k.wait(600); k.state(ov, 'hot'); k.puff([OX, 1.9, z], { n: 16, color: [C.red, C.gray] }); k.stat('b', 'Báo thiếu', 'bad'); k.stat('at', 'Máy build', 'good'); k.stat('u', 'Không hề biết', 'good'); await k.wait(500); k.note('Dừng ngay: “thiếu vani”. Khách không hề biết. Ghi thêm vani vào danh sách rồi Build lại.', 'good'); return; }
      if (!clean) { k.note(lock === 'no' ? 'Danh sách thiếu vani, nhưng tủ của An có sẵn. Không ai nhận ra.' : 'Vani có trong tủ, và lần này cũng có trong danh sách.'); await k.hop(old, { x: OX - .3, y: Y + 1.3, z }, .5, 550); old.visible = false; await k.wait(400); }
      c.visible = true; c.position.set(OX, Y + .5, z + .8); c.scale.setScalar(1); k.pop(c, 0, 1.3); k.stat('b', 'Xong', 'good'); await k.wait(700); if (!clean) { old.position.set(-.55, Y + .55, Z[0]); old.visible = true; }
      await k.hop(c, { x: 3.95, y: Y + .71, z: -.15 }, 1.2, 800); await k.wait(300);
      if (lock === 'no') { k.state(c, 'dead'); k.state(sv, 'hot'); k.shake(sv); paint(C.red); k.puff([3.95, 1.7, 0], { n: 16, color: [C.red, C.gray] }); svL.text('Thiếu vani!').cls('hot'); k.stat('at', 'Khách', 'bad'); k.stat('u', 'Trắng trang', 'bad'); k.note('“Máy em chạy được mà!” Đúng, vì máy An có vani. Server thì không.', 'bad'); return; }
      if (fresh) { paint(C.orange); svL.text('Bánh khác vị').cls('hot'); k.stat('at', 'Khách', 'bad'); k.stat('u', 'Khác hôm qua', 'warn'); k.note('Code y nguyên mà bản build khác lần trước. Muốn giống nhau thì chọn “Khóa cả số”.', 'bad'); return; }
      paint(C.mint); k.puff([3.95, 2.2, 0], { n: 18, color: [C.mint, C.yellow, C.pink] }); svL.text('Chạy tốt').cls('good'); k.stat('at', 'Không có', 'good'); k.stat('u', 'Bình thường', 'good');
      k.note(!clean ? 'Lần này ổn. Nhưng build trên máy An thì lần sau quên món khác cũng không hay.' : lock === 'lock' ? 'Đủ món, đúng số. Build lại lúc nào cũng lấy đúng những thư viện này.' : 'Được rồi. Bấm “Build” lần nữa xem có ra y như vậy không.', clean ? 'good' : '');
    });
    reset();

    return {
      fit: { center: [0, 1.2, .1], box: [10.1, 3.3, 5.8], az: .1, pol: .98, tall: { center: [0, 1.1, .2], box: [10, 3, 5.4], az: 0, pol: .92 } },
      stats: [['b', 'Build'], ['at', 'Lỗi lộ ra ở'], ['u', 'Khách thấy']],
      controls: [
        { type: 'seg', id: 'at', options: [['an', 'Máy của An'], ['clean', 'Máy sạch']], value: 'an' },
        { type: 'btn', id: 'go', label: 'Build', main: true },
        { type: 'seg', id: 'lock', label: 'Danh sách ghi gì', options: [['no', 'Quên ghi vani'], ['name', 'Chỉ ghi tên'], ['lock', 'Khóa cả số']], value: 'no' },
      ],
      hello: 'An dùng vani mà quên ghi vào danh sách. Bấm “Build” trên máy An xem sao.',
      on(id, v) { if (id === 'at') { clean = v === 'clean'; n = 0; k.run(async () => reset()); k.note(clean ? 'Bếp trống trơn. Không có gì ngoài danh sách.' : 'Tủ của An đầy đồ cài từ hồi nào.'); } if (id === 'lock') { lock = v; n = 0; k.run(async () => reset()); k.note({ no: 'Danh sách có ba món, thiếu vani.', name: 'Đã ghi thêm “vani”, chưa ghi loại nào.', lock: 'Ghi cả số phiên bản: đó là lockfile.' }[v]); } if (id === 'go') build(); },
    };
  },
};
