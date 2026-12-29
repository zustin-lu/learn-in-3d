// Dây chuyền chỉnh bằng nút bấm trên máy, so với tờ ghi các bước cất chung với code: ai đó đổi, rồi mất luôn cái máy.
import { makeNode } from '../world/models.js';
const STEPS = ['Lò: 180 độ', 'Nếm: 3 món', 'Đóng hộp'];

export default {
  real: 'Nút bấm hay tờ ghi',
  map: [['Bảng nút trên thân máy', 'Trang cài đặt của máy CI'], ['Tờ ghi các bước', 'File pipeline (YAML)'], ['Kẹp tờ ghi trong sổ công thức', 'Cất chung kho với code'], ['Muốn đổi thì đưa người xem', 'Đổi pipeline bằng pull request']],
  plain: 'Máy làm bánh có chục cái nút, ai đi ngang cũng bấm được, bánh khét mà không biết tại ai. Giờ viết các bước ra tờ giấy kẹp trong sổ, muốn đổi phải ghi tên. Máy hư thì đưa tờ giấy cho máy mới.',
  kid: ['Chụp hình cái bảng nút để dành không được ạ?',
    ['Hình chụp hôm nay, mai có người bấm khác là cũ. Mà cái máy cũng đâu biết nhìn hình.', '“Đúng rồi, máy đâu có mắt!”'],
    ['Ảnh thì không diff, không review được, còn file YAML thì runner đọc rồi chạy luôn.', '“Đíp với rì-viu là gì ạ?” Đúng, mà Na không hiểu. Nói tờ giấy làm được gì mà tấm hình không làm được đi.'],
    ['Được chứ, dán tấm hình lên tường là cái máy tự ngó lên rồi bấm nút y chang vậy.', '“Máy nhìn được hình ạ?” Không. Phải viết ra kiểu chữ mà máy đọc được thì nó mới làm theo.']],
  gaps: [
    ['Ai đó viết bậy vào tờ giấy thì sao?', 'Tờ mới phải cho máy chạy thử và đưa người khác xem đã. Dở thì bỏ, tờ cũ vẫn còn nguyên.', 'Chọn “Viết thành file” và “Có người đổi”, bấm “Thử xem”.'],
    ['Cái máy cháy mất thì phải nhớ lại hết ạ?', 'Không. Các bước nằm trong sổ, đâu nằm trong máy. Đưa tờ giấy cho máy mới là nó làm y như cũ.', 'Chọn “Mất máy CI”, thử cả “Bấm trên máy” lẫn “Viết thành file”.'],
    ['Vậy viết luôn mật khẩu của tiệm lên tờ giấy cho tiện nha?', 'Không nha. Sổ nhiều người xem. Chìa khóa cất trong két, tờ giấy chỉ ghi tên chiếc chìa cần dùng.'],
  ],
  when: ['Có từ hai người trở lên đụng vào dây chuyền', 'Mỗi nhánh có thể cần các bước khác nhau', 'Muốn dựng lại dây chuyền trên máy mới thật nhanh'],
  cost: ['Sai một chỗ lùi dòng trong YAML là hỏng cả lượt', 'File dài dần, phải tách và dọn như code', 'Secret và cài đặt của máy vẫn nằm ngoài file, phải giữ riêng'],
  numbers: [['Dựng lại trên máy mới', '~vài phút'], ['Mật khẩu ghi trong file', '0'], ['Một job chạy tối đa (máy của GitHub)', '6 giờ']],
  say: 'Pipeline của tôi là một file nằm cùng kho với code. Đổi gì cũng qua pull request nên biết ai đổi, vì sao đổi, và lùi lại được. Secret thì để trong két của CI, file chỉ gọi tên nó.',
  deep: [
    ['Kẻ xấu mở pull request sửa luôn file pipeline thì sao?', 'Đó là kiểu tấn công có tên trong OWASP: poisoned pipeline execution. GitHub không đưa secret cho pull request từ fork. Người trong kho thì vẫn phải qua duyệt, và token nên có ít quyền nhất.'],
    ['Dùng action của người khác trong file thì ghi thế nào?', 'Ghim theo mã commit đầy đủ (SHA), đừng ghi theo tag. Tag bị dời sang code khác được. Năm 2025, tj-actions/changed-files bị đúng kiểu đó, hơn 23.000 kho dính.'],
    ['Đẩy liền ba lần thì CI chạy chồng ba lượt à?', 'Mặc định là vậy. Khai concurrency cùng một nhóm và cancel-in-progress: true thì lượt mới tới sẽ hủy lượt cũ đang chạy, đỡ tốn máy.'],
  ],
  quiz: [
    { q: 'Sáng nay mọi bản build đều đỏ dù code của app không ai sửa. Pipeline nằm trong file. Xem gì đầu tiên?', a: ['Hỏi từng người trong nhóm xem ai đổi', 'Lịch sử Git của file pipeline', 'Cài lại máy CI từ đầu'], ok: 1, why: 'File nằm trong Git thì ai đổi, đổi dòng nào, lúc nào đều có sẵn. Thấy dòng sai thì lùi đúng dòng đó.' },
    { q: 'Nhánh mới cần thêm một bước test, các nhánh khác thì chưa. Làm sao?', a: ['Sửa file pipeline ngay trong nhánh mới', 'Đổi cài đặt chung, xong việc đổi lại', 'Dựng riêng một máy CI cho nhánh mới'], ok: 0, why: 'Mỗi nhánh mang theo file của chính nó. Gộp nhánh vào main thì bước test mới vào theo, không ai bị ảnh hưởng trước đó.' },
    { q: 'Đồng nghiệp ghi thẳng mật khẩu database vào file pipeline cho nhanh. Bạn nói gì?', a: ['Được, kho này là kho riêng mà', 'Được, miễn là xóa ở commit sau', 'Cất vào két secret, rồi đổi mật khẩu đó'], ok: 2, why: 'Git nhớ mọi lần sửa nên xóa ở commit sau vẫn còn trong lịch sử. Đã lộ thì phải đổi mật khẩu mới.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [.35, 2.55, 4.55], SZ = -.95, BZ = 1.05, LX = -4;
    k.platform(11.6, 6.2, '#f1e2c8', .14);
    // Ba khâu và băng chuyền
    const st = ['build', 'test', 'box'].map((n, i) => { const g = makeNode(k, { k: n }); g.position.set(X[i], Y, SZ); g.scale.setScalar(.95); return g; });
    const stL = [k.explain(st[0], 'Build', 'nướng bánh theo đúng độ ghi trong cài đặt.', { y: 2.15 }), k.explain(st[1], 'Test', 'nếm thử từng cái trước khi đóng hộp.', { y: 1.8 }), k.explain(st[2], 'Đóng hộp', 'cái nào qua hết các khâu mới được vào hộp.', { y: 1.4 })];
    k.build([[G.box(6.7, .16, .95, .06), C.dark, 2.35, .62, 0], [G.box(6.74, .1, .1, .03), C.yellow, 2.35, .68, .5], [G.box(6.74, .1, .1, .03), C.yellow, 2.35, .68, -.5], ...[-.6, 1.4, 3.4, 5.3].map(x => [G.box(.12, .5, .8, .03), C.steel, x, .35, 0])]).position.set(0, Y, BZ);
    const cake = k.cake(C.pink), HOME = [-.7, Y + .7, BZ]; cake.scale.setScalar(.95);
    // Bảng nút trên máy
    const panel = k.build([[G.box(2.3, .3, 1, .06), C.steel, 0, .15, 0], [G.box(2.1, 2.2, .7, .1), C.white, 0, 1.35, 0], [G.box(1.9, 1.35, .06, .05), C.dark, 0, 1.6, .35], ...[0, 1, 2].map(i => [G.cyl(.13, .13, .1, 20), [C.orange, C.yellow, C.mint][i], -.55 + i * .55, .66, .37, { rx: 1.57 }])]); panel.position.set(LX, Y, -.9); panel.rotation.y = .22;
    // Tờ ghi các bước, kẹp trên cuốn sổ code
    const book = makeNode(k, { k: 'repo' }), sheet = k.build([[G.box(.12, .7, .12, .03), C.woodDark, 0, .35, -.1], [G.box(2, 1.7, .09, .05), C.paper, 0, 1.5, 0], [G.box(.6, .18, .18, .05), C.woodDark, 0, 2.38, .02]]), file = k.group(book, sheet); book.position.set(-.75, 0, -1.25); sheet.position.set(.1, 0, .35); file.position.set(LX, Y, -.75); file.rotation.y = .22;
    const mkRows = (bg, fg, y, z, par) => { const s = k.sign('', 1.75, 1.2, { bg, fg, size: .27 }); par.add(s); s.position.set(par === file ? .1 : 0, y, z); return s; };
    const scr = mkRows(C.dark, '#ffffff', 1.6, .4, panel), txt = mkRows('none', C.navy, 1.45, .41, file);
    const setL = [k.explain(panel, 'Trang cài đặt', 'ai vào được cũng bấm đổi được. Bấm xong thì cái cũ mất luôn.', { y: 2.75 }), k.explain(file, 'File pipeline', 'cất trong kho code. Máy CI đọc tờ này rồi làm theo.', { y: 2.9 })];
    const who = k.person(C.steel), an = k.person(C.pink), whoL = k.label(who, 'Ai đó', { y: 1.35, tone: 'off' }).show(false), anL = k.label(an, 'An', { y: 1.35 }).show(false);
    const diff = k.sign('', 2, .95, { bg: '#fff6df' }); diff.position.set(-1.5, 2.3, .2);
    const feed = X.map((x, i) => k.path([[LX + .9, 1.7, -.4], [x, i ? 1.4 : 1.7, SZ]], { lift: .9 }));

    let asFile = false, lost = false;
    const rows = (a = STEPS) => { scr.set(a.join('\n')); txt.set(a.join('\n')); };
    const reset = () => {
      rows(); panel.visible = !asFile; file.visible = asFile; setL[0].show(!asFile).text('Trang cài đặt').cls(''); setL[1].show(asFile).text('File pipeline').cls(''); k.state(panel, null); scr.visible = true;
      st.forEach((s, i) => { k.state(s, null); s.position.y = Y; stL[i].text(['Build', 'Test', 'Đóng hộp'][i]).cls(''); }); cake.position.set(...HOME); k.state(cake, null); cake.visible = true; diff.scale.setScalar(1e-4);
      for (const [p, l] of [[who, whoL], [an, anL]]) { p.position.set(-5.6, Y, 2.6); p.visible = false; l.show(false); } k.stat('who', '–'); k.stat('red', 0); k.stat('back', '–');
    };
    const walk = (p, x, z, ms, ry) => { const dx = x - p.position.x, dz = z - p.position.z; p.rotation.y = Math.atan2(dx, dz); return k.move(p, { x, z }, ms).then(() => { if (ry != null) p.rotation.y = ry; }); };
    const roll = async (hot, skip) => { // một cái bánh đi hết băng chuyền; hot: lò quá nóng thì khét ngay khâu đầu
      cake.position.set(...HOME); k.state(cake, null);
      for (let i = 0; i < 3; i++) { await k.move(cake, { x: X[i] }, 420); if (skip === i) continue; await k.hop(cake, { x: X[i] }, .3, 260); if (hot) { k.state(cake, 'dead'); k.state(st[0], 'hot'); k.puff([X[0], 1.3, BZ], { color: C.dark, n: 14, up: 2, g: .4, grow: true }); return; } k.puff([X[i], 1.4, BZ], { n: 5, color: C.mint }); }
    };
    const change = async () => {
      if (!asFile) {
        who.visible = true; whoL.show(true); k.note('Có người ghé qua, bấm đổi một ô, rồi đi mất.'); await walk(who, LX + .5, .75, 750, Math.PI); k.shake(panel, 350, .04); rows(['Lò: 280 độ', STEPS[1], STEPS[2]]); await k.wait(450); await walk(who, -5.9, 2.7, 650); who.visible = false; whoL.show(false);
        for (let n = 1; n < 4; n++) { await roll(true); k.stat('red', n, 'bad'); stL[0].text('Build đỏ').cls('hot'); if (n === 1) k.note('Bánh nào ra lò cũng khét. Mà hôm nay có ai sửa công thức đâu?', 'bad'); await k.wait(260); }
        setL[0].text('Ai đổi ô này?').cls('hot'); k.stat('who', '?', 'bad'); k.stat('red', 'tất cả', 'bad'); k.note('Tám người, không ai nhận. Số cũ là bao nhiêu cũng không ai nhớ.', 'bad'); return;
      }
      an.visible = true; anL.show(true); k.note('An muốn đổi độ lò: sửa tờ ghi trên nhánh riêng, rồi mở pull request.'); await walk(an, -1.75, 2.1, 750, .3); diff.set('An, 9 giờ 05\nLò: 180 → 280 độ', '#fff6df'); await k.move(diff, { s: 1 }, 400, k.ease.back); await k.wait(650);
      stL[0].text('Thử tờ của An').cls('yel'); await roll(true); stL[0].text('Nhánh của An: đỏ').cls('hot'); diff.set('CI đỏ, chưa gộp\nLò: 180 → 280 độ', C.red, '#ffffff'); k.stat('who', 'An, 9:05', 'good'); k.stat('red', '1, nháp', 'good'); k.note('Máy chạy thử tờ mới của An: khét. Đỏ ngay trên pull request, chưa ai bị dính.'); await k.wait(1500);
      k.state(st[0], null); stL[0].text('Build').cls(''); setL[1].text('Bản chính: vẫn 180 độ').cls('good'); await roll(false); k.note('Tờ chính vẫn y nguyên, bánh vẫn ra đều. Ai đổi, đổi dòng nào, đều có ghi lại.', 'good');
    };
    const fire = async () => {
      k.note('Máy CI hỏng ổ cứng, mất sạch.', 'bad'); st.forEach(s => k.state(s, 'dead')); cake.visible = false; k.puff([2.4, 1.6, SZ], { n: 26, color: C.dark, up: 2, g: .4, grow: true, spread: 2.4 }); if (!asFile) { k.state(panel, 'dead'); rows(['?', '?', '?']); setL[0].text('Mất cài đặt').cls('hot'); } st.forEach(s => k.shake(s, 500)); await k.wait(1300);
      if (asFile) {
        setL[1].text('Tờ ghi vẫn còn').cls('good'); k.note('Tờ ghi nằm trong kho code, đâu nằm trong máy. Dựng máy mới rồi đưa cho nó đọc.');
        for (let i = 0; i < 3; i++) { await k.send(feed[i], { color: C.yellow, speed: 8 }); k.state(st[i], null); st[i].position.y = Y + .5; await k.move(st[i], { y: Y }, 260, k.ease.out); }
        cake.visible = true; await roll(false); k.stat('back', '~vài phút', 'good'); k.note('Đủ ba khâu, đúng độ lò, y như cũ. Không ai phải nhớ gì hết.', 'good'); return;
      }
      k.note('Cả nhóm ngồi nhớ lại từng ô. “Hình như lò 200 độ?”'); await k.wait(1300); k.state(panel, null); rows(['Lò: 200 độ ?', '…', 'Đóng hộp']);
      for (const i of [0, 2]) { k.state(st[i], null); st[i].position.y = Y + .5; await k.move(st[i], { y: Y }, 420, k.ease.out); await k.wait(250); }
      k.state(st[1], 'ghost'); stL[1].text('Quên khâu này').cls('hot'); k.stat('back', '~2 ngày', 'bad'); k.note('Hai ngày sau dây chuyền chạy lại, mà thiếu mất khâu nếm.', 'bad'); cake.visible = true; await roll(false, 1); await k.wait(500); setL[0].text('Nhớ lại, sai 2 ô').cls('hot'); k.note('Bánh chưa ai nếm cứ thế vào hộp. Thứ chỉ nằm trong đầu người thì sẽ sót.', 'bad');
    };
    reset();

    return {
      fit: { center: [-.05, 1.4, .15], box: [11.2, 3.5, 4.6], az: .1, pol: 1.05, tall: { box: [11, 3.3, 4.2], az: .04, pol: .98 } },
      stats: [['who', 'Ai đổi?'], ['red', 'Bánh khét'], ['back', 'Dựng lại mất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ui', 'Bấm trên máy'], ['file', 'Viết thành file']], value: 'ui' },
        { type: 'btn', id: 'go', label: 'Thử xem', main: true },
        { type: 'seg', id: 'ev', label: 'Chuyện xảy ra', options: [['edit', 'Có người đổi'], ['lost', 'Mất máy CI']], value: 'edit' },
      ],
      hello: 'Sáng nay sẽ có người đổi một ô cài đặt. Bấm “Thử xem” rồi tìm coi ai.',
      on(id, v) {
        if (id === 'go') return k.run(async () => { reset(); await (lost ? fire() : change()); });
        if (id === 'mode') asFile = v === 'file'; else lost = v === 'lost';
        k.run(async () => reset()); k.note(id === 'ev' ? (lost ? 'Cái máy đang giữ dây chuyền sắp hỏng.' : 'Có người muốn đổi độ lò.') : asFile ? 'Các bước viết ra file, nằm chung kho với code.' : 'Các bước là mấy ô bấm chọn, nằm trong máy CI.');
      },
    };
  },
};
