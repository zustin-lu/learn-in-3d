import { counter } from './load-balancer.js';

const N = ['A', 'B', 'C'];
export default {
  real: 'Thẻ gửi đồ',
  map: [['Quầy nhớ mặt khách', 'Session trong RAM server'], ['Quầy khác không biết bạn', 'Bị bắt đăng nhập lại'], ['Tủ hồ sơ chung', 'Kho session (Redis)'], ['Số thẻ trong tay khách', 'Session ID trong cookie']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé gửi đồ ở quầy một, cô ở đó nhớ mặt bé. Qua quầy hai thì chẳng ai biết bé là ai. Nên phát cho bé cái thẻ có số, quầy nào tra sổ chung cũng ra.',
  kid: ['Sao không để bé lúc nào cũng quay lại đúng quầy một ạ?',
    ['Được, nhưng quầy một đóng cửa thì không còn ai biết bé là ai nữa.', '“Vậy phải ghi vào sổ chung mới chắc!”'],
    ['Sticky session được, nhưng node chết là mất session, tải lại dễ lệch.', '“Sét-sần là gì ạ?” Đúng, nhưng Na chỉ nghe tên. Kể chuyện cô nhớ mặt khách sẽ rõ hơn.'],
    ['Không được, vì mỗi quầy chỉ phục vụ mỗi người đúng một lần rồi thôi.', '“Vậy ngày mai Na không được gửi đồ nữa ạ?” Không phải. Chuyện là quầy khác không biết những gì quầy một nhớ.']],
  gaps: [
    ['Trên thẻ ghi gì ạ?', 'Chỉ một dãy số dài khó đoán. Còn chuyện của bé nằm trong sổ chung.', 'Chọn “Kho chung”, bấm “Gửi yêu cầu”.'],
    ['Quầy đóng cửa giữa chừng thì sao?', 'Bé đưa thẻ cho quầy khác, tra sổ chung là ra.', 'Chọn “Kho chung”, bấm “Tắt / bật máy”.'],
    ['Mất cuốn sổ chung thì sao ạ?', 'Ai cũng phải làm lại từ đầu. Nên sổ chung cũng cần một bản dự phòng.'],
  ],
  when: ['Có từ 2 server trở lên', 'Muốn thêm, bớt, thay server lúc nào cũng được', 'Trước khi bật autoscaling'],
  cost: ['Mỗi yêu cầu thêm một lần hỏi kho, ~1 ms', 'Kho chung chết thì mọi người bị đăng xuất', 'Dùng JWT thì khó hủy phiên ngay lập tức'],
  numbers: [['Hỏi Redis một lần', '~0,5–1 ms'], ['Một phiên nặng', '~1 KB']],
  say: 'Tôi giữ server stateless: session để ở Redis, client chỉ cầm session ID trong cookie. Nhờ vậy load balancer gửi khách vào máy nào cũng được.',
  deep: [
    ['Sticky session là gì, có nên dùng?', 'Load balancer luôn gửi một khách về đúng máy cũ. Làm nhanh, nhưng máy đó chết là mất phiên, và tải dễ lệch. Chỉ nên dùng tạm.'],
    ['Session trong Redis hay JWT?', 'JWT tự chứa thông tin nên khỏi hỏi kho, hợp với nhiều dịch vụ. Đổi lại khó thu hồi. Thường dùng JWT sống ngắn kèm refresh token.'],
    ['Ngoài session còn gì làm server thành stateful?', 'File upload, cache trong RAM, cron, WebSocket. File đưa ra object storage, cache ra Redis, cron giao cho một bộ hẹn giờ chung. WebSocket vẫn nằm ở một máy, chỉ ghi ra Redis ai đang nối máy nào.'],
  ],
  quiz: [
    { q: 'Thêm server thứ hai xong, khách cứ bị đăng xuất ngẫu nhiên. Vì sao?', a: ['Phiên nằm trong RAM của từng máy', 'Server mới có cấu hình yếu hơn', 'Cookie của khách bị quá dài'], ok: 0, why: 'Yêu cầu rơi vào máy chưa từng gặp khách nên bị coi là chưa đăng nhập. Đưa phiên ra kho chung.' },
    { q: 'Khách upload ảnh đại diện vào ổ đĩa server A. Lần sau vào server B thì?', a: ['Ảnh vẫn hiện như bình thường', 'Ảnh lỗi vì B không có file', 'Ảnh hiện nhưng bị mờ hơn'], ok: 1, why: 'File trên ổ đĩa cũng là trạng thái riêng của máy. Lưu ảnh ra object storage để máy nào cũng lấy được.' },
    { q: 'Cần khóa ngay tài khoản bị hack. Cách nào làm được liền?', a: ['JWT có hạn 30 ngày', 'Đổi logo trang đăng nhập', 'Xóa session trong Redis'], ok: 2, why: 'Xóa session trong kho là yêu cầu kế tiếp bị từ chối. JWT đã phát ra thì vẫn dùng được tới khi hết hạn.' },
  ],

  demo(k) {
    const { G, C } = k, X = [-3.5, 0, 3.5], colors = [C.pink, C.sky, C.mint];
    k.platform(11.4, 6.6, '#f6ead3', .14).position.z = -.55;
    const Q = X.map((x, i) => { const c = counter(k, colors[i]); c.g.position.set(x, .14, -.2); return c; });
    // Sổ riêng của từng quầy
    const book = X.map(x => { const s = k.sign('', 1.02, .42); s.position.set(x, .6, .2); return s; });
    // Tủ session chung phía sau
    const cp = [[G.box(2.3, 1.9, .8, .06), C.red, 0, .95, 0], [G.box(2.45, .1, .95, .04), C.white, 0, 1.95, 0]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cp.push([G.box(.46, .46, .05, .02), '#fff1cf', -.81 + c * .54, .4 + r * .56, .41], [G.sph(.035, 8), C.dark, -.81 + c * .54, .34 + r * .56, .45]);
    cp.push([G.cone(.2, .5, 4), C.yellow, 0, 2.3, 0], [G.cone(.2, .5, 4), C.yellow, .08, 2.18, 0, { rz: Math.PI }]);
    const store = k.build(cp); store.position.set(0, .14, -2.75);
    const cell = k.mesh(G.box(.46, .46, .07, .02), C.yellow, { emissive: C.yellow, glow: .8 }); cell.position.set(-.27, 1.1, -2.31); cell.visible = false;
    const wire = X.map(x => k.path([[x, .28, -.95], [x * .5, .28, -1.9], [Math.sign(x) * .6, .5, -2.3]].filter((p, i) => x || i !== 1)));
    const pipes = wire.map(w => k.pipe(w, { r: .05 }));
    const me = k.person(C.yellow, { hair: '#6b3a2a' }), tag = k.sign('Thẻ 27', .8, .34, { bg: C.yellow, fg: C.navy }); tag.renderOrder = 5;
    const ml = k.explain(me, 'Khách (client)', 'giữ thẻ 27, là session ID trong cookie. Gửi kèm mỗi yêu cầu.', { y: 1.4 }); ml.text('Đã đăng nhập');
    const sl = k.explain(store, 'Tủ session chung', () => mode === 'local' ? 'chưa có, mỗi quầy tự giữ sổ riêng.' : 'mọi quầy tra cùng một tủ, nên ai cũng biết bạn.', { y: 2.95 });
    const ql = Q.map((c, i) => k.explain(c.g, 'Server ' + N[i], () => dead === i ? 'đã tắt.' : mode === 'shared' ? 'không nhớ gì, cần là hỏi tủ chung.' : home === i ? 'đang nhớ thẻ 27 trong sổ của mình.' : 'chưa từng gặp thẻ 27.', { y: 2.86 }));
    let mode = 'local', cur = 0, home = 0, dead = -1, again = 0, ok = 0;
    const paint = () => {
      const shared = mode === 'shared';
      book.forEach((b, i) => b.set(dead === i ? 'tắt' : shared ? 'không nhớ' : home === i ? 'Nhớ: thẻ 27' : 'Sổ trống', dead === i ? C.steel : !shared && home === i ? C.yellow : C.white, dead === i ? '#fff' : C.navy));
      k.stat('at', dead === cur ? 'tắt' : N[cur]); k.stat('ok', ok, ok ? 'good' : ''); k.stat('again', again + ' lần', again ? 'bad' : 'good');
      cell.visible = shared; pipes.forEach(p => { p.visible = shared; }); k.state(store, shared ? null : 'ghost'); sl.text(shared ? 'Tủ session chung' : 'Chưa có tủ chung').cls(shared ? 'yel' : 'off');
    };
    const front = i => ({ x: X[i], z: 2.15 });
    const settle = () => { me.position.set(X[cur], .14, 2.15); me.rotation.y = Math.PI; paint(); };
    const ask = () => k.run(async () => {
      settle(); let to = (cur + 1) % 3; if (to === dead) to = (to + 1) % 3; cur = to;
      ml.text('Cho xem đơn hàng').cls(''); me.rotation.y = X[to] > me.position.x ? Math.PI / 2 : -Math.PI / 2; k.note(`Load balancer chỉ khách sang server ${N[to]}.`);
      await k.move(me, front(to), 380 + Math.abs(X[to] - me.position.x) * 90); me.rotation.y = Math.PI; paint(); const who = Q[to].who;
      if (mode === 'shared') {
        k.note(`Server ${N[to]} cầm số thẻ 27, hỏi tủ chung…`); await k.send(wire[to], { color: C.yellow, speed: 5, size: .15 }); await k.tween(260, t => cell.scale.setScalar(1 + Math.sin(t * Math.PI) * .5)); await k.send(wire[to], { color: C.mint, speed: 5, size: .15, rev: true });
        ok++; paint(); ml.text('Đơn của tôi đây rồi').cls('good'); k.puff([X[to], 1.6, .4], { n: 10, color: [C.mint, C.yellow] }); return k.note(`Server ${N[to]} chưa từng gặp khách mà vẫn phục vụ được ngay.`, 'good');
      }
      await k.wait(250);
      if (home === to) { ok++; paint(); ml.text('Quầy này nhớ tôi').cls('good'); return k.note(`May quá, đúng server ${N[to]} đang giữ phiên.`, 'good'); }
      ml.text('Bạn là ai?').cls('hot'); Q[to].light(C.red); k.puff([X[to], 1.7, .4], { n: 10, color: C.red }); await k.tween(420, t => { who.rotation.y = Math.sin(t * 18) * .4; }, k.ease.lin); who.rotation.y = 0; Q[to].light(C.mint);
      again++; home = to; paint(); ml.text('Lại phải đăng nhập').cls('hot'); k.note(`Server ${N[to]} không có phiên của khách. Bắt đăng nhập lại.`, 'bad');
    });
    const kill = () => k.run(async () => {
      if (dead >= 0) { Q[dead].down(false); ql[dead].text('Server ' + N[dead]).cls(''); dead = -1; settle(); return k.note('Bật máy lại rồi.'); }
      const i = mode === 'local' && home >= 0 ? home : cur; dead = i; Q[i].down(true); ql[i].text('Server ' + N[i] + ' tắt').cls('hot'); k.puff([X[i], 1.6, 0], { n: 16, color: [C.steel, C.red], up: 2 });
      if (mode === 'local') { home = -1; settle(); ml.text('Mất phiên rồi').cls('hot'); k.note(`Server ${N[i]} tắt, phiên trong RAM của nó mất theo.`, 'bad'); } else { settle(); ml.text('Vẫn đăng nhập').cls('good'); k.note('Tắt một máy không mất phiên nào, vì phiên nằm ở tủ chung.', 'good'); }
    });
    const setMode = m => { if (dead >= 0) { Q[dead].down(false); ql[dead].text('Server ' + N[dead]).cls(''); } mode = m; cur = home = 0; dead = -1; again = ok = 0; ml.text('Đã đăng nhập').cls('good'); k.run(async () => settle()); };
    setMode('local');
    return {
      fit: { center: [0, 1.4, -.4], box: [11, 3.2, 6], az: .14, pol: .98, tall: { az: .08, pol: .92 } },
      stats: [['at', 'Đang ở server'], ['ok', 'Phục vụ được'], ['again', 'Đăng nhập lại']],
      controls: [
        { type: 'seg', id: 'mode', options: [['local', 'Máy tự nhớ'], ['shared', 'Kho chung']], value: 'local' },
        { type: 'btn', id: 'ask', label: 'Gửi yêu cầu', main: true },
        { type: 'btn', id: 'kill', label: 'Tắt / bật máy' },
      ],
      hello: 'Bạn vừa đăng nhập ở server A. Gửi thêm vài yêu cầu xem.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'shared' ? 'Phiên chuyển ra tủ chung. Gửi yêu cầu lại xem.' : 'Mỗi server tự giữ phiên trong RAM của mình.'); } if (id === 'ask') ask(); if (id === 'kill') kill(); },
      tick(dt, t) { tag.position.set(me.position.x + .62, .62 + Math.sin(t * 3) * .02, me.position.z + .1); },
    };
  },
};
