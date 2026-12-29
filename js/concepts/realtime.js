// Realtime: hỏi hoài (polling), hỏi rồi chờ (long polling), hoặc mở sẵn đường ống (WebSocket).
export default {
  real: 'Chờ thư ở bưu điện',
  map: [['Chạy ra hỏi “có thư chưa?”', 'Polling'], ['Đứng chờ tới khi có thư', 'Long polling'], ['Ống thư nối thẳng vào nhà', 'WebSocket'], ['Loa báo một chiều', 'Server-Sent Events (SSE)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé chờ thư. Cứ năm phút chạy ra bưu điện hỏi thì mỏi chân. Nên bưu điện nối một cái ống tới tận nhà, có thư là thả xuống liền.',
  kid: ['Nối ống cho mọi nhà luôn được không ạ?',
    ['Được, nhưng ống nào cũng phải có người giữ suốt, dù cả ngày không có thư.', '“Vậy ai ít thư thì khỏi nối ống!”'],
    ['Được, nhưng mỗi websocket là một connection phải giữ, rất tốn RAM server.', '“Quép-xóc-két là gì ạ?” Đúng, nhưng Na không thấy tốn cái gì. Nói về người đứng giữ ống đi.'],
    ['Được, ống nối xong rồi thì không tốn gì nữa, nối mấy triệu nhà cũng vậy.', '“Mấy triệu cái ống ai trông ạ?” Đúng vậy, ống nào cũng phải có người trông.']],
  gaps: [
    ['Chạy ra hỏi hoài thì hại gì?', 'Phần lớn lần hỏi là “chưa có”. Tốn công cả hai bên mà tin vẫn tới trễ.', 'Chọn “Polling”, xem vài vòng rồi bấm “Có thư mới”.'],
    ['Ống bị đứt thì sao ạ?', 'Nối lại, rồi hỏi “từ lúc đứt tới giờ có gì không?” để khỏi sót thư.'],
    ['Chỉ cần nghe báo tin, không cần gửi lên thì sao?', 'Thì gắn cái loa một chiều là đủ, đơn giản hơn ống hai chiều.'],
  ],
  when: ['Chat, game, hai bên cùng gửi: WebSocket', 'Thông báo, bảng giá, xem vị trí shipper (một chiều): SSE', 'Vài phút mới đổi một lần: polling là đủ'],
  cost: ['Mỗi khách giữ một kết nối, tốn RAM máy chủ', 'Phải biết khách đang nối vào máy nào', 'Rớt mạng thì phải nối lại và gửi bù tin'],
  numbers: [['Kết nối mỗi máy', '~50–100 nghìn'], ['Tin tới sau', '~50–100 ms'], ['Nhịp ping giữ nối', '~30 giây']],
  say: 'Chat cần hai chiều nên tôi dùng WebSocket. Mỗi gateway giữ khoảng 50 nghìn kết nối, Redis lưu ai nối vào máy nào, tin đi giữa các máy qua pub/sub.',
  deep: [
    ['WebSocket hay SSE?', 'SSE chạy trên HTTP, một chiều từ server, tự nối lại, đơn giản. WebSocket hai chiều. Chỉ cần đẩy tin xuống thì SSE là đủ.'],
    ['A nối máy 1, B nối máy 7. Tin tới B bằng cách nào?', 'Máy 1 lưu tin, tra Redis thấy B ở máy 7, rồi gửi qua pub/sub hoặc queue. Máy 7 đẩy xuống ống của B.'],
    ['Khách mất mạng 2 phút thì sao?', 'Tin vẫn lưu ở database. Khi nối lại, khách gửi số thứ tự tin cuối cùng đã nhận, server gửi bù phần thiếu.'],
  ],
  quiz: [
    { q: '1 triệu khách, polling mỗi 5 giây. Server nhận bao nhiêu request?', a: ['~200 nghìn mỗi giây', '~5 nghìn mỗi giây', '~1 triệu mỗi phút'], ok: 0, why: '1 triệu chia 5 giây là 200 nghìn/giây, và phần lớn câu trả lời là “chưa có gì”.' },
    { q: 'Trang hiện tiến độ xuất file, chỉ server báo xuống. Chọn gì gọn nhất?', a: ['SSE (Server-Sent Events)', 'WebSocket hai chiều', 'Polling mỗi 100 ms'], ok: 0, why: 'Một chiều, chạy trên HTTP thường, trình duyệt tự nối lại. Không cần WebSocket.' },
    { q: 'Deploy lại server chat, 50 nghìn khách rớt kết nối cùng lúc. Lo nhất là gì?', a: ['Tin nhắn cũ trong database bị xóa hết', 'Tất cả nối lại một lượt làm sập server', 'Khách phải đăng ký lại tài khoản từ đầu'], ok: 1, why: 'Cho khách chờ một khoảng ngẫu nhiên rồi mới nối lại, và rút khách ra từ từ khi deploy.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14;
    k.platform(11.4, 5.6, '#f6ead0', .14);
    k.build([[G.box(6, .03, 1.2, .01), '#e0c08c', 0, Y + .015, .9]]);
    const house = k.build([[G.box(2.2, 1.5, 1.8, .06), '#fff3dc', 0, .75, 0], [G.cone(1.85, 1.1, 4), C.red, 0, 2.02, 0, { ry: Math.PI / 4 }], [G.box(.5, .95, .06, .03), C.woodDark, .35, .48, .92], [G.sph(.035, 8), C.yellow, .52, .48, .97], [G.box(.55, .5, .05, .02), '#ffe9a8', -.5, .85, .91, { f: 'glow' }], [G.box(.3, .6, .3, .03), C.steel, .6, 2.15, -.3]]);
    house.position.set(-4.1, Y, -.9);
    const post = k.build([[G.box(2.6, 1.9, 1.7, .06), '#ffffff', 0, .95, 0], [G.box(2.8, .2, 1.9, .05), C.yellow, 0, 1.98, 0], [G.box(1.6, .5, .06, .03), C.navy, 0, 1.5, .87], [G.box(1.5, .5, .06, .03), '#5f8f78', 0, .95, .86], [G.box(1.7, .1, .4, .03), C.wood, 0, .66, 1], [G.box(.62, .38, .06, .03), C.yellow, 0, 2.36, .3], [G.cone(.3, .02, 3), C.red, 0, 2.42, .34, { rx: Math.PI / 2, ry: Math.PI, sz: .6 }]]);
    post.position.set(4, Y, -.9); const plate = k.sign('BƯU ĐIỆN', 1.5, .42, { bg: 'none', fg: '#fff' }); plate.position.set(0, 1.5, .91); post.add(plate);
    k.explain(house, 'Nhà bạn', 'điện thoại đang mở app, chờ tin nhắn.', { y: 2.8 }); k.explain(post, 'Bưu điện', () => ({ poll: 'chỉ trả lời khi được hỏi, không tự báo.', long: 'giữ câu hỏi lại, có thư mới trả lời.', ws: 'có thư là thả ngay vào ống.' })[mode], { y: 2.95 });
    const you = k.person(C.blue, { hair: '#7a4b2a' }), clerk = k.person(C.yellow, { hat: 'cap', hatColor: C.red }); clerk.position.set(2.75, Y, .5); clerk.rotation.y = -1.2; clerk.scale.setScalar(.95);
    const H = [-2.7, Y, .9], O = [1.75, Y, .9]; const say = k.label(you, '', { y: 1.5 }), ans = k.label(clerk, '', { y: -.1, z: .8 }).show(false);
    const letter = k.envelope(C.white); letter.visible = false;
    // Ống thư khí nén
    const tubeP = k.path([[3.3, 1.75, -.35], [2.4, 2.5, -.6], [0, 2.75, -.8], [-2.4, 2.5, -.6], [-3.3, 1.5, -.2]]), tube = k.mesh(new k.THREE.TubeGeometry(tubeP.curve, 60, .2, 14), C.sky, { opacity: .55, rough: .1 });
    const rings = k.build([-.0, .25, .5, .75, 1].map(t => { const v = tubeP.at(t, new k.THREE.Vector3()), d = tubeP.curve.getTangentAt(t); return [G.torus(.21, .045), C.yellow, v.x, v.y, v.z, { ry: Math.atan2(d.x, d.z), f: 'metal' }]; }));
    const tubeL = k.explain(k.group(tube, rings), 'Ống mở sẵn', 'kết nối WebSocket: mở một lần rồi hai bên gửi lúc nào cũng được.', { y: 3.05, z: -.8 });

    let mode = 'poll', every = 3, waste = 0, got = 0, mail = 0;
    const count = () => { k.stat('waste', waste, waste > 2 ? 'bad' : mode === 'ws' ? 'good' : ''); };
    const deliver = () => { const s = k.time - mail; mail = 0; got++; k.stat('lag', s < 1.2 ? '< 1 giây' : '~' + Math.round(s) + ' giây', s < 1.6 ? 'good' : 'bad'); return s; };
    const go = async (x, ms) => { you.rotation.y = x > you.position.x ? Math.PI / 2 : -Math.PI / 2; await k.move(you, { x }, ms, k.ease.io); };
    const home = async () => { letter.visible = true; you.add(letter); letter.position.set(0, .35, .36); await go(H[0], 750); you.rotation.y = 0; const s = deliver(); say.text('Có thư!').cls('good'); k.puff([H[0], 1.7, H[2]], { color: [C.mint, C.yellow], n: 14 }); await k.wait(900); letter.visible = false; return s; };
    const loop = () => k.run(async () => {
      you.position.set(...H); you.rotation.y = 0; you.rotation.z = 0; letter.visible = false; ans.show(false); tube.visible = rings.visible = mode === 'ws'; tubeL.show(mode === 'ws'); say.show(true); k.stat('conn', mode === 'poll' ? 'Mở rồi đóng' : 'Giữ mở', mode === 'ws' ? 'good' : ''); count();
      if (mode === 'ws') { say.text('Ngồi nhà chờ').cls(''); if (mail) await push(); return; }
      if (mode === 'poll') for (;;) {
        say.text('Có thư chưa?').cls(''); await go(O[0], 750); await k.wait(150);
        if (mail) { ans.text('Có đây!').cls('good').show(true); await k.wait(350); ans.show(false); const s = await home(); k.note(`Thư tới lúc nào không biết, phải đợi lần hỏi kế tiếp (~${Math.max(1, Math.round(s))} giây).`, 'bad'); }
        else { ans.text('Chưa').cls('off').show(true); waste++; count(); say.text('Lại về tay không').cls('off'); await k.wait(350); ans.show(false); await go(H[0], 750); you.rotation.y = 0; }
        say.text(`Nghỉ ${every} giây`).cls('off'); await k.wait(every * 1000);
      }
      for (;;) {
        say.text('Có thư chưa?').cls(''); await go(O[0], 750); say.text('Tôi đứng đây chờ').cls('yel'); you.rotation.y = 1.4;
        while (!mail) await k.wait(120);
        ans.text('Có đây!').cls('good').show(true); await k.wait(250); ans.show(false); await home(); k.note('Có thư là nhận ngay, nhưng nhận xong lại phải chạy ra hỏi tiếp.');
      }
    });
    const push = async () => { ans.text('Thả vào ống').cls('good').show(true); await k.send(tubeP, { color: '#ffffff', size: .17, speed: 9 }); ans.show(false); deliver(); say.text('Có thư!').cls('good'); k.puff([-3.2, 1.6, 0], { color: [C.mint, C.yellow], n: 16 }); k.note('Thư tự bay vào nhà ngay lập tức, không một lần hỏi thừa.', 'good'); await k.wait(1300); say.text('Ngồi nhà chờ').cls(''); };
    const event = () => { if (!mail) mail = k.time; k.puff([4, 2.7, -.6], { color: C.yellow, n: 12 }); k.stat('lag', 'đang chờ…', 'warn'); k.note('Có thư mới ở bưu điện. Bao lâu thì bạn biết?'); if (mode === 'ws') k.run(push); };
    loop(); k.stat('lag', '–');

    return {
      fit: { center: [0, 1.4, 0], box: [11, 3.5, 5], az: .06, pol: 1.1, tall: { box: [10.8, 3.6, 4.4], az: 0, pol: 1.02 } },
      stats: [['waste', 'Lần hỏi phí công'], ['lag', 'Biết tin sau'], ['conn', 'Kết nối']],
      controls: [
        { type: 'seg', id: 'mode', options: [['poll', 'Polling'], ['long', 'Long polling'], ['ws', 'WebSocket']], value: 'poll' },
        { type: 'btn', id: 'mail', label: 'Có thư mới', main: true },
        { type: 'range', id: 'every', label: 'Nghỉ', min: 1, max: 8, value: 3, format: v => v + ' giây' },
      ],
      hello: 'Nhìn số lần hỏi phí công tăng dần, rồi bấm “Có thư mới”.',
      on(id, v) { if (id === 'mode') { mode = v; waste = 0; mail = 0; k.stat('lag', '–'); loop(); k.note({ poll: 'Cứ vài giây lại chạy ra hỏi, dù chẳng có gì.', long: 'Chạy ra hỏi rồi đứng chờ tới khi có thư.', ws: 'Nối ống một lần. Có thư là bưu điện thả xuống ngay.' }[v]); } if (id === 'every') every = v; if (id === 'mail') event(); },
      tick(dt, t) { you.children[0].position.y = Math.abs(Math.sin(t * 7)) * (Math.abs(you.position.x - H[0]) > .1 && Math.abs(you.position.x - O[0]) > .1 ? .07 : .01); },
    };
  },
};
