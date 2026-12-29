// Chìa dán trên trang công thức: ai chép kho về cũng có. Xóa trang không xóa được lịch sử, chỉ đổi ổ khóa mới cứu được. Cất két thì chìa ra ngoài vài giây.
import { makeNode } from '../world/models.js';

export default {
  real: 'Chìa dán trên công thức',
  map: [['Tờ công thức ai cũng chép', 'Kho code (Git)'], ['Chìa dán luôn vào tờ giấy', 'Mật khẩu viết thẳng trong code'], ['Cái két', 'Secret store'], ['Thay ổ khóa', 'Đổi khóa (rotate)']],
  plain: 'Cô chủ dán chìa nhà lên tờ công thức rồi photo cho cả xóm. Xé chìa khỏi tờ mới thì mấy tờ cũ vẫn còn. Phải thay ổ khóa, rồi cất chìa mới vào két.',
  kid: ['Xé cái chìa trên tờ giấy đi là xong chứ ạ?',
    ['Chưa xong. Người ta photo tờ cũ mang về rồi. Thay ổ khóa thì mới yên tâm được.', '“À, chìa cũ thành miếng sắt thôi!”'],
    ['Chưa, commit cũ vẫn còn trong lịch sử Git, phải rotate credential trước đã.', '“Rô-tết là gì ạ?” Đúng, mà Na không hiểu vì sao phải làm. Kể mấy tờ photo ngoài xóm đi.'],
    ['Xong rồi, xé nhanh thì không ai kịp thấy, mấy tờ photo cũ cũng tự mất chìa luôn.', '“Giấy ở nhà người ta mà tự mất ạ?” Không. Tờ đã photo thì mình với không tới nữa.']],
  gaps: [
    ['Két thì ai mở được?', 'Chỉ đúng người, đúng việc đang cần. Đưa chìa một lúc, xong việc thì thu lại.', 'Chọn “Cất trong két”, bấm “Đẩy code”.'],
    ['Lỡ lộ chìa rồi thì làm gì trước?', 'Thay ổ khóa ngay. Đi tìm xem ai lấy, dọn giấy cũ, mấy chuyện đó tính sau.', 'Bấm “Đẩy code”, rồi bấm “Đổi khóa”.'],
    ['Một chìa mở mọi cửa cho tiện được không?', 'Tiện cho mình thì cũng tiện cho kẻ trộm. Mỗi cửa một chìa, mất một chìa chỉ lo một cửa.'],
  ],
  when: ['App cần mật khẩu database hay khóa API', 'CI phải đăng nhập vào server hoặc kho image', 'Có nhiều môi trường, mỗi nơi một bộ khóa riêng'],
  cost: ['Thêm một hệ thống phải luôn sống', 'Phải đổi khóa đều đặn, và biết ai đang dùng', 'Khóa vẫn lọt ra log được, đừng ỷ vào việc che chữ'],
  numbers: [['Lộ khóa thì việc đầu tiên là', 'đổi khóa'], ['Một secret trên GitHub nặng tối đa', '48 KB'], ['Mỗi repo cất được', '100 secret']],
  say: 'Khóa nằm trong secret store, pipeline chỉ nhận đúng khóa của job đó lúc chạy. Lỡ lộ vào Git thì tôi đổi khóa trước rồi mới dọn lịch sử, vì xóa dòng không xóa được bản người khác đã chép.',
  deep: [
    ['CI có che khóa trong log không?', 'GitHub Actions có che, nhưng không bảo đảm hết: khóa bị đổi dạng, như base64, có thể lọt qua. Đừng in ra. Lỡ in thì đổi khóa.'],
    ['Người lạ mở pull request từ fork có đọc được secret không?', 'Với GitHub Actions, workflow chạy cho pull request từ fork không nhận secret, chỉ có GITHUB_TOKEN.'],
    ['Có cách nào khỏi cất khóa dài hạn trong CI?', 'Dùng OIDC: job trình giấy tờ của mình, bên đám mây kiểm tra rồi phát chìa ngắn hạn cho đúng job đó. GitHub không còn giữ khóa dài hạn nào của đám mây.'],
  ],
  quiz: [
    { q: 'An lỡ đẩy khóa API lên repo công khai 10 phút trước. Việc đầu tiên?', a: ['Xóa dòng đó rồi đẩy commit mới', 'Chuyển repo sang riêng tư ngay', 'Thu hồi khóa đó và tạo khóa mới'], ok: 2, why: 'Coi như đã có người chép. Khóa cũ hết tác dụng thì lịch sử còn sót cũng vô hại.' },
    { q: 'Quên mất giá trị một secret đã lưu trong GitHub. Xem lại được không?', a: ['Không, chỉ ghi giá trị mới đè lên được', 'Được, gọi REST API là ra giá trị cũ', 'Được, nếu bạn là chủ của repo'], ok: 0, why: 'GitHub chỉ trả về tên và ngày cập nhật, không trả giá trị.' },
    { q: 'Staging và production dùng chung một mật khẩu database. Vấn đề lớn nhất?', a: ['Hai nơi cùng đăng nhập thì database bị treo', 'Lộ ở staging là mất luôn cả production', 'Mỗi lần đổi mật khẩu phải sửa ở hai chỗ'], ok: 1, why: 'Staging nhiều người vào nên dễ lộ hơn. Mỗi nơi một khóa thì mất một chỗ chỉ lo một chỗ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, FRONT = [-4.45, Y, 1.05], BACK = [-3.75, Y, -1.1], AT = [[-2.15, -1.6], [-1.15, .1], [-1.95, 2]], LOCK = [4.05, .95], CI = [1.75, .95];
    k.platform(11.8, 6.3, '#e8dbc6', Y);
    // Trang code: trang mới đứng trước, trang cũ lùi ra sau thành lịch sử
    const page = () => { const s = k.sign('', 1.5, .8, { bg: 'none', size: .23 }), g = k.group(k.build([[G.box(1.75, 1.4, .1, .05), C.paper, 0, .78, 0], [G.box(1.85, .1, .5, .03), C.navy, 0, .05, 0], [G.box(1.2, .05, .02, .01), C.steel, -.1, 1.36, .06]], 'sec-page'), s); s.position.set(0, .92, .07); g.userData.s = s; return g; };
    const now = page(), old = page(); old.userData.s.set('mật khẩu:\nbanhkem1');
    const folk = [k.person(C.mint), k.person(C.orange, { hair: '#6b4a3a' }), makeNode(k, { k: 'thief' })];
    const vault = makeNode(k, { k: 'vault' }), ci = makeNode(k, { k: 'ci' }), db = makeNode(k, { k: 'db' }); vault.position.set(.55, Y, -1.7); ci.position.set(CI[0], Y, CI[1]); ci.scale.setScalar(.8); db.position.set(4.05, Y, -.95);
    const body = k.mesh(G.box(.8, .62, .34, .08), C.yellow), hole = k.build([[G.cyl(.09, .09, .05, 16), C.dark, 0, .04, .18, { rx: Math.PI / 2 }], [G.box(.07, .2, .05, .02), C.dark, 0, -.1, .18]]), bow = k.build([[G.torus(.25, .06, Math.PI), C.steel, 0, 0, 0, { f: 'metal' }], [G.cyl(.06, .06, .22, 12), C.steel, -.25, -.1, 0, { f: 'metal' }], [G.cyl(.06, .06, .22, 12), C.steel, .25, -.1, 0, { f: 'metal' }]]), lock = k.group(body, hole, bow); lock.position.set(LOCK[0], Y + .34, LOCK[1]);
    // Chìa: 0 trên trang, 1 An, 2 Bình, 3 người lạ, 4 chìa do két giữ
    const key = k.many(() => [[G.torus(.15, .05), '#ffffff', 0, .22, 0], [G.box(.08, .4, .07, .02), '#ffffff', 0, -.1, 0], [G.box(.15, .07, .07, .02), '#ffffff', .1, -.25, 0], [G.box(.11, .07, .07, .02), '#ffffff', .08, -.12, 0]], 5, { name: 'sec-key' }), copy = k.many(G.box(.42, .54, .04, .02), 3, { color: C.paper });
    const nowL = k.explain(now, 'Code mới nhất', () => mode === 'vault' ? 'chỉ ghi tên chìa, còn chìa thật nằm trong két.' : 'trang ai cũng xem và chép được.', { y: 1.85 }), oldL = k.explain(old, 'Trang cũ', 'lịch sử Git giữ mọi lần sửa, kể cả dòng bạn đã xóa.', { y: 1.95 });
    k.explain(folk[0], 'Cả đội', 'ai chép kho về máy là có mọi thứ nằm trong đó.', { y: 1.4 }); k.tap(folk[1], folk[0].userData.tap); const thiefL = k.explain(folk[2], 'Người lạ', 'kho công khai thì người lạ cũng chép được, như mọi người.', { y: 1.45 });
    const vaultL = k.explain(vault, 'Két', 'secret store: đưa đúng chìa cho đúng việc, lúc cần mới đưa.', { y: 1.85 }), ciL = k.explain(ci, 'Máy CI', 'chạy việc ra bản, cần chìa để vào database.', { y: 1.65 }), dbL = k.explain(db, 'Database', 'sổ đơn hàng. Ổ khóa phía trước chỉ nhận đúng một loại chìa.', { y: 2.15 });

    let mode = 'code', leak = false, cut = false, rot = false, carry = false;
    const hang = (o, [x, y, z]) => o.position.set(x, y, z), pin = ([x, , z], c) => key.set(0, x + .68, Y + 1.32, z + .14).color(0, c);
    const shut = c => { body.material.color.set(c); bow.position.set(0, .38, 0); bow.rotation.z = 0; };
    const open = async () => { await k.move(bow, { y: .56, rz: -.35 }, 260); };
    const give = i => { const [x, z] = AT[i]; copy.set(i, x + .38, Y + .62, z + .3); if (mode === 'code') key.set(i + 1, x + .42, Y + .72, z + .4, .8).color(i + 1, rot ? C.steel : C.yellow); };
    // Vẽ lại đúng tình trạng hiện tại, bấm giữa chừng cũng không dở dang
    const base = () => {
      const code = mode === 'code'; hang(now, FRONT); hang(old, BACK); now.visible = true; old.visible = cut; oldL.show(cut); now.userData.s.set(!code ? 'mật khẩu:\nhỏi két' : cut ? 'mật khẩu:\n(đã xóa)' : 'mật khẩu:\nbanhkem1');
      for (let i = 0; i < 5; i++) key.hide(i); for (let i = 0; i < 3; i++) copy.hide(i); if (code) pin(cut ? BACK : FRONT, rot ? C.steel : C.yellow);
      folk.forEach((p, i) => { p.position.set(AT[i][0], Y, AT[i][1]); p.rotation.y = .4; if (leak) give(i); }); carry = leak; shut(rot ? C.sky : C.yellow); lock.position.x = LOCK[0];
      k.state(vault, code && !rot ? 'ghost' : null); vaultL.text('Két').cls('').show(!code || rot); k.state(db, null); ciL.text('Máy CI').cls('').show(!code); dbL.text('Database').cls(''); thiefL.text('Người lạ').cls(''); nowL.text('Code mới nhất').cls('');
      const bad = code && leak && !rot; k.stat('who', bad ? '3 người' : leak ? '0 người' : '–', bad ? 'bad' : leak ? 'good' : ''); k.stat('old', !leak ? '–' : !code ? 'không có' : rot ? 'vô dụng' : 'còn mở được', !leak ? '' : bad ? 'bad' : 'good'); k.stat('in', '–');
    };
    const walk = async () => { const t = folk[2]; await k.move(t, { x: 1.4, z: 2.4, ry: 1.3 }, 650, k.ease.lin); await k.move(t, { x: LOCK[0] - .9, z: LOCK[1] + .75, ry: .9 }, 550, k.ease.lin); };
    const breakIn = async () => { await walk(); await open(); k.state(db, 'hot'); dbL.text('Bị đọc trộm').cls('hot'); thiefL.text('Vào được rồi').cls('hot'); k.stat('in', 'vào được', 'bad'); k.puff([4.05, 2, -.5], { n: 14, color: C.red }); };
    const spread = async () => { for (let i = 0; i < 3; i++) { const [x, z] = AT[i], path = k.path([[FRONT[0] + .6, 1.1, FRONT[2]], [x + .3, 1, z + .2]], { lift: .9 }); k.send(path, { color: C.paper, speed: 5, size: .16 }).then(() => { give(i); if (i === 2) carry = true; if (mode === 'code') k.stat('who', `${i + 1} người`, 'bad'); }); await k.wait(260); } await k.wait(900); };
    const push = () => k.run(async () => {
      leak = cut = rot = false; base(); k.pop(now); leak = true;
      if (mode === 'code') { k.note('Mật khẩu viết thẳng trong code, rồi đẩy lên kho công khai.'); await k.wait(600); await spread(); k.note('Ai chép kho về cũng có luôn cái chìa, kể cả người lạ.', 'bad'); k.stat('old', 'còn mở được', 'bad'); await breakIn(); k.note('Người lạ đọc được đơn hàng. Thử “Xóa dòng đó” xem có cứu nổi không.', 'bad'); return; }
      k.note('Code chỉ ghi “hỏi két”. Ai chép về cũng chỉ thấy tên cái chìa.'); await k.wait(600); await spread(); k.stat('who', '0 người', 'good'); k.stat('old', 'không có', 'good'); thiefL.text('Không có chìa').cls('off'); await k.wait(300);
      k.note('Máy CI cần vào database. Két đưa chìa cho đúng việc đó.'); ciL.text('Đang ra bản').cls('yel'); key.color(4, rot ? C.sky : C.yellow); const go = (a, b, ms) => k.tween(ms, t => key.set(4, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .4, a[2] + (b[2] - a[2]) * t, 1.25));
      await go([.55, 1.1, -1], [CI[0], 1.75, CI[1] + .3], 650); await k.wait(200); await go([CI[0], 1.75, CI[1] + .3], [LOCK[0], .55, LOCK[1] + .35], 650); await open(); k.state(db, 'good'); dbL.text('Mở đúng người').cls('good'); await k.wait(500);
      key.hide(4); shut(C.yellow); ciL.text('Xong việc').cls('good'); k.stat('in', 'đứng ngoài', 'good'); k.note('Chìa chỉ ra ngoài lúc việc đó chạy, xong là hết. Người lạ chép kho cũng tay không.', 'good');
    });
    const erase = () => k.run(async () => {
      base(); if (mode === 'vault') { k.note('Trong code đâu có chìa nào để xóa. Chỉ có dòng “hỏi két”.', 'good'); return; } if (!leak) { k.note('Chưa đẩy code lên thì chưa lộ. Bấm “Đẩy code” trước đã.'); return; }
      if (cut) { k.note(rot ? 'Trang cũ vẫn còn đó, nhưng chìa trên đó đã hết tác dụng.' : 'Xóa thêm lần nữa thì trang cũ vẫn nằm trong lịch sử.', rot ? 'good' : 'bad'); return; }
      cut = true; const old0 = rot ? C.steel : C.yellow; oldL.show(true); old.visible = true; now.visible = false; k.note('Đẩy trang mới không có chìa. Trang cũ lùi vào lịch sử.'); await k.tween(700, t => { const p = FRONT.map((v, i) => v + (BACK[i] - v) * t); hang(old, p); pin(p, old0); }); now.visible = true; now.userData.s.set('mật khẩu:\n(đã xóa)'); k.pop(now); await k.wait(600);
      if (rot) { k.note('Đổi khóa rồi nên trang cũ có lộ cũng không sao.', 'good'); return; }
      k.note('Nhưng Git nhớ mọi lần sửa, và người ta đã chép về rồi.', 'bad'); await breakIn(); k.note('Chìa cũ vẫn mở được cửa. Phải làm cho nó hết tác dụng: bấm “Đổi khóa”.', 'bad');
    });
    const rotate = () => k.run(async () => {
      base(); if (mode === 'vault') { k.note('Chỉ sửa một chỗ là két. Lần chạy sau tự nhận chìa mới, code giữ nguyên.', 'good'); await k.tween(600, t => { lock.rotation.y = t * Math.PI * 2; }); shut(C.sky); await k.wait(700); lock.rotation.y = 0; return; }
      if (!leak) { k.note('Chưa lộ thì chưa gấp. Bấm “Đẩy code” xem chuyện gì xảy ra đã.'); return; } if (rot) { k.note('Khóa vừa đổi rồi. Giờ chọn “Cất trong két” để khỏi lộ lần nữa.', 'good'); return; }
      rot = true; k.note('Thay ổ khóa mới trước, chuyện khác tính sau.'); await k.tween(700, t => { lock.rotation.y = t * Math.PI * 2; if (t > .5) body.material.color.set(C.sky); }); lock.rotation.y = 0; for (let i = 0; i < 4; i++) key.color(i, C.steel); k.puff([LOCK[0], 1.2, LOCK[1]], { n: 14, color: C.sky }); k.stat('who', '0 người', 'good'); k.stat('old', 'vô dụng', 'good'); await k.wait(300);
      await walk(); k.shake(lock, 500, .07); thiefL.text('Mở không được').cls('good'); k.stat('in', 'đứng ngoài', 'good'); await k.wait(500); k.state(vault, null); k.pop(vault); vaultL.text('Chìa mới ở đây').cls('good').show(true); k.note('Chìa cũ thành sắt vụn. Chìa mới đừng dán lên giấy nữa, chọn “Cất trong két”.', 'good');
    });
    base();

    return {
      fit: { center: [-.1, 1, .1], box: [11.1, 2.7, 5.6], az: .1, pol: 1, tall: { box: [11.2, 2.6, 5.4], az: 0, pol: .88 } },
      stats: [['who', 'Cầm được chìa'], ['old', 'Chìa đã lộ'], ['in', 'Người lạ']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cất chìa ở đâu', options: [['code', 'Dán trong code'], ['vault', 'Cất trong két']], value: 'code' },
        { type: 'btn', id: 'push', label: 'Đẩy code', main: true },
        { type: 'btn', id: 'erase', label: 'Xóa dòng đó' },
        { type: 'btn', id: 'rotate', label: 'Đổi khóa' },
      ],
      hello: 'Mật khẩu database đang nằm ngay trong code. Bấm “Đẩy code” xem ai có được nó.',
      on(id, v) { if (id === 'push') return push(); if (id === 'erase') return erase(); if (id === 'rotate') return rotate(); mode = v; leak = cut = rot = false; k.run(async () => { lock.rotation.y = 0; base(); }); k.note(mode === 'vault' ? 'Chìa nằm trong két. Code chỉ ghi tên của nó.' : 'Chìa dán ngay trên trang code cho tiện.'); },
      tick() { if (!carry) return; const { x, z } = folk[2].position; copy.set(2, x + .38, Y + .62, z + .3); if (mode === 'code') key.set(3, x + .45, Y + .78, z + .42, .9); },
    };
  },
};
