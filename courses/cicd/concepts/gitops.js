// Bảng ghi trong Git và bếp thật. Có người sửa tay lúc 2 giờ sáng, robot phát hiện hai bên lệch nhau rồi báo hoặc kéo về.
import { makeNode } from '../world/models.js';

export default {
  real: 'Máy lạnh đặt 25 độ',
  map: [['Số độ bạn đặt trên máy', 'Cấu hình mong muốn, ghi trong Git'], ['Nhiệt độ thật trong phòng', 'Hệ thống đang chạy'], ['Máy tự đo rồi tự chỉnh', 'Robot đối chiếu (reconcile)'], ['Có người mở cửa sổ', 'Sửa tay trên cụm máy, gây lệch (drift)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Như máy lạnh đặt 25 độ, máy cứ tự đo rồi tự chỉnh về 25. Tiệm có một tấm bảng ghi bếp phải trông thế nào, và một chú robot so bảng với bếp thật. Muốn đổi bếp thì sửa bảng, đừng lén sửa bếp.',
  kid: ['Sao không chạy thẳng vào bếp mà sửa cho nhanh ạ?',
    ['Vì sửa lén thì tấm bảng không biết. Dọn theo bảng là mất chỗ đã sửa.', '“Như con giấu đồ chơi rồi quên chỗ giấu!”'],
    ['Vì sửa tay làm cluster drift khỏi Git, lần sync sau sẽ ghi đè lên hết.', '“Đờ-ríp là gì ạ?” Đúng, mà Na chưa hiểu. Kể chuyện tấm bảng với cái bếp thật đi.'],
    ['Vì sửa thẳng trong bếp sẽ làm hỏng chú robot, nên tiệm cấm mọi người vào.', '“Robot yếu vậy hả cô?” Không phải. Robot không hỏng, chỉ là nó tin tấm bảng chứ không tin bếp.']],
  gaps: [
    ['Robot có tự biết bảng ghi sai không ạ?', 'Không. Bảng ghi sai thì robot làm sai theo, rất nhanh và rất đều. Nên phải có người đọc lại trước khi sửa bảng.'],
    ['Lỡ gấp quá phải sửa thẳng trong bếp thì sao?', 'Cứ cứu trước, rồi ghi lại lên bảng ngay. Để robot chỉ báo thì nó sẽ nhắc mình chuyện đó.', 'Chọn “Chỉ báo lệch”, bấm “Đông khách”.'],
    ['Muốn quay về như hôm qua thì làm gì ạ?', 'Lật bảng về trang hôm qua, robot thấy bảng đổi là tự dọn bếp theo.', 'Bấm “Đông khách”, xong bấm “Lùi commit”.'],
  ],
  when: ['Nhiều cụm máy hoặc nhiều đội cùng sửa cấu hình', 'Cần biết ai đổi gì, lúc nào, vì sao', 'Muốn dựng lại cả hệ thống từ con số không'],
  cost: ['Thêm một robot phải nuôi, và nó cầm chìa vào cụm', 'Chữa cháy bằng tay sẽ bị kéo về nếu quên sửa Git', 'Secret không được ghi thẳng vào Git, phải có cách riêng'],
  numbers: [['Argo CD hỏi Git', 'mỗi 2 đến 3 phút'], ['Tự kéo về (self-heal)', 'mặc định tắt'], ['Bật rồi thì kéo về sau', '~5 giây'], ['Tự xóa thứ thừa (prune)', 'mặc định tắt']],
  say: 'Git ghi hệ thống phải trông thế nào, một robot chạy trong cụm liên tục so và kéo về cho khớp. Muốn đổi thì mở PR, muốn lùi thì revert commit. Ai sửa tay thì lệch hiện ra ngay.',
  deep: [
    ['Khác gì CI chạy lệnh deploy cuối pipeline?', 'CI đẩy thì đẩy một lần rồi thôi, sau đó ai sửa tay nó không biết. GitOps là robot ở trong cụm tự kéo về và so liên tục. Thêm một điểm: CI không cần cầm chìa vào production nữa.'],
    ['Bốn nguyên tắc của GitOps là gì?', 'OpenGitOps ghi: mô tả trạng thái mong muốn (declarative), lưu có phiên bản và không sửa đè, phần mềm tự kéo về, và liên tục đối chiếu. Thiếu ý cuối thì mới chỉ là cất cấu hình trong Git.'],
    ['Có nên bật self-heal ngay không?', 'Argo CD để tắt sẵn. Nhiều đội bắt đầu bằng chế độ chỉ báo lệch, sửa hết những chỗ vẫn quen làm tay, rồi mới bật. Bật sớm quá thì lần chữa cháy nửa đêm sẽ bị robot gạt đi.'],
  ],
  quiz: [
    { q: 'Self-heal đang bật. Bạn tăng tay từ 3 lên 5 bản chạy. Điều gì xảy ra?', a: ['Robot chép số 5 của bạn vào Git', 'Robot kéo về 3 sau vài giây', 'Giữ 5 cho tới lần ra bản sau'], ok: 1, why: 'Robot chỉ tin Git. Muốn giữ 5 thì ghi 5 vào Git.' },
    { q: 'Bản mới lỗi. Lùi kiểu GitOps là làm gì?', a: ['Vào cụm, gõ lệnh lùi bằng tay', 'Tắt robot rồi cài lại bản cũ', 'Revert commit, để robot kéo về'], ok: 2, why: 'Lùi bằng tay thì Git vẫn ghi bản lỗi, robot sẽ đưa nó trở lại hoặc báo lệch mãi.' },
    { q: 'Đội cất hết file cấu hình trong Git, mỗi lần đổi có người chạy lệnh tay. Đã là GitOps chưa?', a: ['Chưa, thiếu phần tự kéo và so liên tục', 'Rồi, vì cấu hình đã nằm hết trong Git', 'Rồi, miễn là có người review commit'], ok: 0, why: 'Có sổ mà không ai đối chiếu thì sổ và thực tế vẫn trôi xa nhau.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, H = Math.PI / 2, VC = { v90: C.pink, v91: C.mint }, NONE = '#d9d2c3';
    k.platform(11.6, 6, '#f1e2c8', .14);
    // Trái: tấm bảng trong Git, năm ô. Phải: năm cái bếp thật
    const board = k.build([[G.box(3.3, 2.05, .16, .07), C.dark, 0, 1.35, 0], [G.box(3.05, 1.8, .06, .04), '#fdf8ec', 0, 1.35, .08], [G.box(.14, .5, .14, .03), C.wood, -1.3, .25, 0], [G.box(.14, .5, .14, .03), C.wood, 1.3, .25, 0]]); board.position.set(-3.75, Y, -1.1); const plate = k.sign('v90 · 3 bếp', 1.7, .42); plate.position.set(-3.75, Y + 1.88, -.98);
    const want = k.many(G.box(.44, .44, .1, .04), 5), page = k.many(G.box(.4, .1, .5, .03), 6);
    const range = k.build([[G.box(4.3, .5, 1.2, .06), C.wood, 0, .25, 0], [G.box(4.45, .1, 1.35, .04), C.woodDark, 0, .54, 0]]); range.position.set(3.1, Y, -.9);
    const ovens = [0, 1, 2, 3, 4].map(i => { const o = k.build([[G.box(.68, .62, .7, .06), C.white, 0, .31, 0], [G.box(.46, .3, .04, .03), C.yellow, 0, .28, .35, { f: 'glow' }], [G.box(.46, .05, .06, .02), C.steel, 0, .5, .36]]); o.position.set(1.48 + i * .81, Y + .59, -.9); return o; }), real = k.many(G.cyl(.24, .24, .16, 20), 5);
    const bot = makeNode(k, { k: 'sync' }); bot.position.set(-.55, Y, -.9); const wayA = k.path([[-2.05, Y + 1.2, -.9], [-1.1, Y + 1.2, -.7]]), wayB = k.path([[0, Y + 1.2, -.7], [1, Y + 1.1, -.8]]), beams = [wayA, wayB].map(w => k.pipe(w, { color: C.sky, r: .04 }));
    const an = k.person(C.blue, { hat: 'hard' }), eaters = k.crowd(10), moon = k.mesh(G.sph(.36), '#ffe9a8', { emissive: '#ffdf80', glow: .7 }); moon.position.set(1.1, 3.35, -2.4); moon.castShadow = false;

    let mode = 'none', how = 'hand', git, run, commits, busy = false;
    const boardL = k.explain(board, 'Git ghi', 'bếp phải có mấy lò, chạy bản nào. Mỗi thẻ dưới chân là một commit.', { y: 2.75 }), rangeL = k.explain(range, 'Đang chạy', 'bếp thật, thứ khách đang dùng.', { y: 2 }), botL = k.explain(bot, 'Robot so sánh', 'đọc Git, nhìn bếp thật, thấy khác thì báo hoặc kéo về.', { y: 1.9 }), anL = k.explain(an, 'An', 'trực đêm.', { y: 1.25 }), pageL = k.explain(k.group(), 'Commit', 'lùi cũng là thêm một commit, không xóa trang nào.', { y: 0 }), eatL = k.label(k.group(), '', {});
    pageL.target.position.set(-4.2, Y - .1, 2.35); eatL.target.position.set(3.1, Y - .1, 2.4);
    const drawGit = () => { for (let i = 0; i < 5; i++) { want.set(i, -4.95 + i * .6, Y + 1.12, -.95); want.color(i, i < git.n ? VC[git.v] : NONE); } plate.set(`${git.v} · ${git.n} bếp`); for (let i = 0; i < 6; i++) i < commits.length ? page.set(i, -5 + i * .5, Y + .06, .95).color(i, VC[commits[i].v]) : page.hide(i); k.stat('git', `${git.v}, ${git.n} bếp`); same(); };
    const drawRun = () => { ovens.forEach((o, i) => { o.visible = i < run.n; i < run.n ? real.set(i, 1.48 + i * .81, Y + 1.29, -.9).color(i, VC[run.v]) : real.hide(i); }); k.stat('run', `${run.v}, ${run.n} bếp`); same(); };
    const same = () => { if (!git || !run) return; const ok = git.n === run.n && git.v === run.v; k.stat('same', ok ? 'khớp' : 'lệch', ok ? 'good' : 'bad'); };
    const crowd = (n, mad) => { for (let i = 0; i < 10; i++) { if (i >= n) { eaters.hide(i); continue; } eaters.set(i, 1.5 + (i % 5) * .8, .75 + (i / 5 | 0) * .65, Math.PI, .8, Y); eaters.color(i, mad ? C.red : [C.mint, C.purple, C.sky][i % 3]); } eatL.show(n > 0).text(mad ? 'Khách chờ dài' : 'Khách ổn').cls(mad ? 'hot' : 'good'); };
    const commit = async (v, n) => { git = { v, n }; commits.push(git); if (commits.length > 6) commits.shift(); drawGit(); k.puff([-3.75, 1.4, -.6], { n: 8, color: VC[v] }); await k.wait(500); };
    const look = async () => { for (let i = 0; i < 2; i++) { k.send(wayA, { color: C.yellow, speed: 2.4, size: .1 }); k.send(wayB, { color: C.yellow, speed: 2.4, size: .1 }); await k.wait(350); } };
    const pull = async () => { await look(); k.shake(bot, 300, .04); const more = git.n > run.n; run = { ...git }; drawRun(); for (let i = 0; i < run.n; i++) if (more && i > 2) k.pop(ovens[i]); k.puff([3.1, 1.7, -.6], { n: 12, color: VC[run.v] }); };
    const mood = () => crowd(10, run.n < 5);
    const reset = () => { git = { v: 'v90', n: 3 }; run = { ...git }; commits = [git]; drawGit(); drawRun(); ovens.forEach(o => { o.scale.setScalar(1); }); an.position.set(.9, Y, 2.1); an.rotation.y = 0; anL.text('An').cls(''); moon.visible = false; const on = mode !== 'none'; k.state(bot, on ? null : 'dim'); beams.forEach(b => { b.visible = on; }); botL.text(on ? 'Robot so sánh' : 'Chưa có robot').cls(on ? '' : 'off'); rangeL.cls('').text('Đang chạy'); boardL.cls(''); crowd(5, false); busy = false; };
    const go = () => k.run(async () => {
      reset(); busy = true; const none = mode === 'none', heal = mode === 'heal';
      moon.visible = true; k.pop(moon); crowd(10, true); k.note('2 giờ sáng, khách đổ vào. Ba bếp không kịp, phải có năm.', 'bad'); await k.wait(1500);
      if (how === 'hand') {
        k.note('An chạy thẳng vào bếp, bật thêm hai cái. Gấp quá, không ghi vào Git.'); await k.move(an, { x: 4.6, z: .2 }, 800); run = { v: 'v90', n: 5 }; drawRun(); k.pop(ovens[3]); k.pop(ovens[4]); mood(); rangeL.text('Đang chạy: sửa tay').cls('yel'); await k.wait(1300); k.move(an, { x: .9, z: 2.1 }, 800);
        if (heal) { k.note('Vài giây sau robot so: Git ghi 3, bếp thật có 5.'); await look(); botL.text('Lệch!').cls('hot'); await k.wait(700); await pull(); botL.text('Đã kéo về').cls('good'); rangeL.text('Đang chạy').cls(''); mood(); await k.wait(300); k.note('Robot kéo về 3 bếp, khách lại chờ. Nó chỉ tin Git, nên phải sửa trong Git.', 'bad'); busy = false; return; }
        if (!none) { await look(); botL.text('Lệch: 3 và 5').cls('hot'); k.shake(bot, 400, .05); k.note('Robot không đụng vào bếp, chỉ bật đèn: Git ghi 3, bếp thật có 5.'); await k.wait(1600); moon.visible = false; k.note('Sáng ra An thấy đèn, ghi số 5 vào Git. Hai bên khớp lại.'); await commit('v90', 5); botL.text('Khớp').cls('good'); rangeL.text('Đang chạy').cls(''); await k.wait(1000); }
        else { moon.visible = false; k.note('Sáng ra ai cũng quên. Không có gì nhắc là Git và bếp đang lệch nhau.'); await k.wait(1600); }
      } else {
        k.note('An sửa số 3 thành 5 trong Git, có người duyệt nhanh rồi gộp.'); await k.move(an, { x: -1.6, z: .6 }, 700); await commit('v90', 5); await k.wait(600);
        if (none) { moon.visible = false; boardL.cls('yel'); k.note('Bảng đã đổi mà bếp thật vẫn vậy. Không ai chạy lệnh thì Git chỉ là tờ giấy.', 'bad'); busy = false; return; }
        botL.text('Git vừa đổi').cls('yel'); await pull(); botL.text('Khớp').cls('good'); mood(); k.note('Robot thấy Git đổi, tự bật thêm hai bếp. Khách ổn.', 'good'); k.move(an, { x: .9, z: 2.1 }, 700); await k.wait(1400); moon.visible = false;
      }
      k.note('Tuần sau ra v91, theo đúng những gì Git ghi.'); await commit('v91', git.n); await k.wait(400); if (none) { await k.move(an, { x: 1, z: .3 }, 500); run = { ...git }; drawRun(); } else await pull(); mood();
      if (run.n < 5) { rangeL.text('Mất hai bếp').cls('hot'); k.shake(range, 400, .05); k.note('Chỗ sửa tay bị đè mất, cháy lại y như cũ mà không ai nhớ vì sao.', 'bad'); } else k.note('Lên v91 mà vẫn đủ năm bếp, vì con số 5 nằm trong Git.', 'good');
      busy = false;
    });
    const back = () => {
      if (commits.length < 2 || busy) { k.note(busy ? 'Đợi xong đã rồi hãy lùi.' : 'Mới có một commit, chưa có gì để lùi. Bấm “Đông khách” trước.'); return; }
      k.run(async () => { busy = true; k.note('Revert: thêm một commit mới, nội dung quay về như trước.'); const p = commits[commits.length - 2]; await commit(p.v, p.n); await k.wait(500); if (mode === 'none') { const ok = run.v === p.v && run.n === p.n; k.note(ok ? 'Khớp lại, nhưng chỉ vì lúc nãy chưa ai chạy tay. Lần sau chưa chắc.' : 'Git đã lùi mà bếp thật chưa. Vẫn phải có người chạy tay.', ok ? '' : 'bad'); } else { await pull(); botL.text('Khớp').cls('good'); mood(); k.note(`Robot kéo bếp về ${run.v}, ${run.n} bếp. Lịch sử còn đủ, ai lùi cũng thấy.`, 'good'); } busy = false; });
    };
    reset();

    return {
      fit: { center: [-.1, 1.3, -.1], box: [11, 3.3, 4.4], az: .08, pol: 1.02, tall: { center: [-.1, 1.25, .2], box: [11.2, 3.4, 4.8], az: 0, pol: .98 } },
      stats: [['git', 'Git ghi'], ['run', 'Đang chạy'], ['same', 'Hai bên']],
      tick(dt) { if (mode !== 'none' && bot.userData.spin) bot.userData.spin.rotation.z -= dt * 1.4; },
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'Không robot'], ['tell', 'Chỉ báo lệch'], ['heal', 'Tự kéo về']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Đông khách', main: true },
        { type: 'seg', id: 'how', label: 'An sửa ở đâu', options: [['hand', 'Sửa tay'], ['git', 'Sửa Git']], value: 'hand' },
        { type: 'btn', id: 'back', label: 'Lùi commit' },
      ],
      hello: 'Git ghi 3 bếp, đang chạy 3 bếp. Bấm “Đông khách” xem đêm nay ra sao.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ none: 'Có Git nhưng không ai so. Đổi gì cũng phải chạy tay.', tell: 'Git đổi thì robot làm theo. Bếp bị sửa tay thì nó chỉ báo.', heal: 'Bật self-heal: bếp thật khác Git là robot kéo về ngay.' }[v]); } if (id === 'how') { how = v; k.run(async () => reset()); k.note(v === 'hand' ? 'An sẽ chạy thẳng vào bếp cho nhanh.' : 'An sẽ sửa con số trong Git rồi để máy làm.'); } if (id === 'go') go(); if (id === 'back') back(); },
    };
  },
};
