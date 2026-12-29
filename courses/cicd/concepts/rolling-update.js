// Bốn máy sau bộ chia khách: tắt hết một lượt, thay từng máy mà không hỏi thăm, hay hỏi thăm rồi mới đi tiếp.
import { makeNode } from '../world/models.js';
const N = 4, SX = [-4.05, -1.35, 1.35, 4.05];

export default {
  real: 'Thay bóng đèn trong tiệm',
  map: [['Thay từng bóng một', 'Rolling update'], ['Bật thử, sáng rồi mới thay tiếp', 'Health check (readiness)'], ['Người chỉ khách vào chỗ sáng', 'Load balancer'], ['Bóng mới không sáng thì dừng', 'Rollout đứng lại']],
  plain: 'Tiệm có bốn quầy. Muốn đổi mẻ bánh mới, đừng đóng cả bốn. Đổi một quầy, hỏi quầy đó khỏe chưa, khỏe rồi mới đổi quầy kế. Khách lúc nào cũng có chỗ mua.',
  kid: ['Đổi từng quầy thì lâu, sao không đổi hết một lần ạ?',
    ['Đổi hết thì khách phải đứng ngoài, mà bánh mới dở là cả bốn quầy cùng dở.', '“À, chừa mấy quầy cũ cho chắc!”'],
    ['Vì rolling update kèm health check thì không có downtime khi rollout.', '“Đao-tham là gì ạ?” Đúng, mà Na không hiểu. Nói khách có phải đứng ngoài không đi.'],
    ['Vì mỗi ngày người ta chỉ được phép đổi đúng một quầy thôi, đó là luật.', '“Ai ra luật đó ạ?” Không ai cả. Đổi dần để khách luôn có chỗ mua, và hỏng thì dừng kịp.']],
  gaps: [
    ['Quầy mới mở ra mà không bán được thì sao?', 'Hỏi thăm là biết. Nó không trả lời thì dừng luôn, ba quầy kia vẫn bán bánh cũ.', 'Chọn “Thay + hỏi thăm” và “Bản mới hỏng”, bấm “Ra bản mới”.'],
    ['Không hỏi thăm có được không?', 'Được, tới ngày gặp mẻ hỏng. Lúc đó cứ thay hoài, tới khi cả bốn quầy đều hỏng.', 'Chọn “Thay dần” và “Bản mới hỏng”, bấm “Ra bản mới”.'],
    ['Đang đổi dở, khách gặp bánh cũ hay bánh mới?', 'Cả hai, tùy khách vào quầy nào. Nên bánh cũ và bánh mới phải ăn chung với nhau được.'],
  ],
  when: ['Mặc định cho app chạy từ hai máy trở lên', 'Bản mới và bản cũ chạy cùng lúc được', 'Không muốn trả tiền cho gấp đôi số máy'],
  cost: ['Lùi lại cũng phải thay từng máy, nên chậm', 'Có một lúc hai bản chạy song song', 'Health check sơ sài thì vẫn thay nhầm bản hỏng'],
  numbers: [['Kubernetes: được tạo thêm (maxSurge)', '25%'], ['Được thiếu tối đa (maxUnavailable)', '25%'], ['Không tiến triển thì báo hỏng sau', '600 giây'], ['Bản cũ giữ lại để lùi', '10']],
  say: 'Tôi thay dần từng máy sau load balancer. Máy mới qua readiness check mới nhận khách, chưa qua thì rollout dừng lại và các máy cũ vẫn phục vụ. Đổi lại hai bản chạy cùng lúc, nên API và database phải hợp với cả hai.',
  deep: [
    ['maxSurge và maxUnavailable làm gì?', 'maxSurge là được tạo dư bao nhiêu máy, maxUnavailable là được thiếu bao nhiêu. Mặc định đều 25%, dư thì làm tròn lên, thiếu thì làm tròn xuống. Với 4 pod là dư 1, thiếu 1.'],
    ['Readiness khác liveness chỗ nào?', 'Readiness hỏi “nhận khách được chưa”, chưa thì rút khỏi danh sách nhận khách. Liveness hỏi “còn sống không”, không thì khởi động lại. Khởi động chậm thì dùng thêm startup probe.'],
    ['Máy cũ đang phục vụ dở thì tắt sao cho êm?', 'Kubernetes gửi SIGTERM, chờ mặc định 30 giây rồi mới SIGKILL. App nhận SIGTERM thì thôi nhận việc mới, làm nốt việc đang dở. Muốn lùi thì dùng lệnh kubectl rollout undo.'],
  ],
  quiz: [
    { q: 'App có 4 máy. Bản mới không khởi động nổi, nhưng cả 4 máy vẫn bị thay hết. Thiếu cái gì?', a: ['Health check chặn trước khi thay máy kế', 'Thêm vài máy nữa để thay lâu hơn', 'Một người ngồi bấm thay từng máy'], ok: 0, why: 'Không hỏi thăm thì dây chuyền tưởng máy mới ổn và cứ đi tiếp. Thêm máy chỉ làm nó hỏng chậm hơn.' },
    { q: 'Đang thay dở 2 trên 4 máy. Bản mới đổi tên một trường trong API, vài khách bỗng báo lỗi. Vì sao?', a: ['Load balancer chia khách không đều', 'Hai bản chạy cùng lúc mà không hợp nhau', 'Máy cũ chạy lâu quá nên bị chậm'], ok: 1, why: 'Trang của bản mới có thể gọi trúng máy còn bản cũ. Thay dần thì hai bản phải hiểu nhau.' },
    { q: 'App chỉ chạy trên đúng một máy, và máy không đủ chỗ để chạy thêm bản thứ hai. Rolling update giúp gì?', a: ['Khách không thấy gì, vì thay rất nhanh', 'Ra bản nhanh hơn vì ít máy', 'Gần như không, vẫn có lúc không ai phục vụ'], ok: 2, why: 'Muốn thay mà không đóng cửa thì lúc nào cũng phải còn một máy khỏe. Cần ít nhất hai, hoặc chỗ để tạo dư một máy.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, Z = -1.35, GOOD = C.mint, BADC = C.red;
    k.platform(11, 7, '#e6e3cf', .14);
    // Mỗi ô có hai máy: bản cũ màu trắng, bản mới màu vàng
    k.build(SX.map(x => [G.box(1.75, .1, 1.5, .05), '#fffdf7', x, Y + .05, Z]));
    const old = SX.map(x => { const s = k.server({ h: 1.75, w: 1.15 }); s.position.set(x, Y + .1, Z); return s; });
    const neu = SX.map(x => { const s = k.server({ h: 1.75, w: 1.15, color: C.yellow }); s.position.set(x, Y + .1, Z); return s; });
    const lamp = SX.map(x => { const m = k.mesh(G.sph(.15), C.steel, { emissive: '#000' }); m.position.set(x, Y + 2.25, Z); return m; }), light = (i, c) => { lamp[i].material.color.set(c || C.steel); lamp[i].material.emissive.set(c || '#000'); lamp[i].material.emissiveIntensity = c ? .55 : 0; };
    k.build(SX.map(x => [G.cyl(.035, .035, .4, 8), C.steel, x, Y + 2.02, Z]));
    const lb = makeNode(k, { k: 'lb', bare: 1 }); lb.position.set(0, Y, 1.35); lb.scale.setScalar(.9);
    k.explain(lb, 'Bộ chia khách', 'chỉ gửi khách tới máy đang khỏe. Máy đang cài thì né ra.', { y: -.12, z: 1.15 });
    const crowd = k.crowd(8), CC = [C.pink, C.sky, C.mint, C.orange, C.purple, C.yellow]; for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, j = i % 4; crowd.set(i, s * (2.35 + (j % 2) * .72 + (j / 2 | 0) * .3), 2.05 + (j / 2 | 0) * .7, Math.PI * .5 * s * -1, .85, Y); }
    const mood = k.label([-2.9, 1.5, 2.3], 'Khách', {}), say = (t, c = '') => mood.text(t).cls(c);
    const road = SX.map(x => k.path([[0, .75, 1.3], [x * .55, .72, .45], [x, .8, Z + .6]])); road.forEach(p => k.pipe(p, { color: C.steel, r: .035 }));
    const flow = road.map(p => k.stream(p, { rate: 2, speed: 4, color: C.mint, size: .1 })), inn = [-1, 1].map(s => k.stream(k.path([[s * 2.3, .7, 2.1], [0, .75, 1.35]], { lift: .3 }), { rate: 4, speed: 4, color: C.mint, size: .1 }));
    const info = i => ver[i] === 'old' ? 'máy đang chạy bản cũ v60, phục vụ bình thường.' : ver[i] === 'new' ? (good ? 'bản mới v61, đã nhận khách.' : 'bản mới v61 mở không lên, khách vào là lỗi.') : 'đang cài, tạm thời không nhận khách.';
    const tag = SX.map((x, i) => { for (const s of [old[i], neu[i]]) k.tap(s, () => k.note(`Máy ${i + 1}: ${info(i)}`)); return k.explain([x, Y + 2.5, Z], 'Máy ' + (i + 1), () => info(i), { y: 0 }); });

    let mode = 'all', good = true; const ver = new Array(N).fill('old');
    // Mỗi máy: old | off (đang cài) | new. Khách chỉ bị lỗi khi vào máy có bản hỏng hoặc không còn máy nào.
    const paint = () => {
      const on = ver.filter(v => v !== 'off' && v !== 'out').length, ok = ver.filter(v => v === 'old' || (v === 'new' && good)).length, bad = on - ok;
      ver.forEach((v, i) => { const serve = v === 'old' || v === 'new'; flow[i].rate = serve ? 8 / Math.max(on, 1) : 0; flow[i].color = v === 'new' && !good ? BADC : GOOD; tag[i].text(v === 'old' ? 'v60' : v === 'off' ? 'Đang cài' : v === 'out' ? 'Không khỏe' : good ? 'v61' : 'v61 hỏng').cls(v === 'off' ? 'off' : v === 'out' || (v === 'new' && !good) ? 'hot' : v === 'new' ? 'good' : ''); });
      inn.forEach(s => { s.rate = on ? 4 : 0; }); const err = on ? Math.round(bad / on * 100) : 100, sad = Math.round(err / 100 * 8);
      for (let i = 0; i < 8; i++) crowd.color(i, !on ? C.gray : (i * 3) % 8 < sad ? C.red : CC[i % 6]);
      k.stat('up', ok + '/4', ok === 4 ? 'good' : ok ? 'warn' : 'bad'); k.stat('err', !on ? 'Đóng cửa' : err ? `Lỗi ${err}%` : 'Ổn', err ? 'bad' : 'good'); k.stat('done', ver.filter(v => v === 'new').length + '/4');
      say(!on ? 'Tiệm đóng cửa' : err ? `${err}% khách gặp lỗi` : 'Khách mua bình thường', err ? 'hot' : 'good');
    };
    const reset = () => { for (let i = 0; i < N; i++) { ver[i] = 'old'; old[i].visible = true; neu[i].visible = false; for (const s of [old[i], neu[i]]) { k.state(s, null); s.scale.setScalar(1); s.position.set(SX[i], Y + .1, Z); } light(i, mode === 'ask' ? C.mint : null); } paint(); k.stat('done', '0/4'); say('Khách'); };
    const off = async (i, ms = 420) => { ver[i] = 'off'; light(i, null); paint(); k.state(old[i], 'dead'); await k.move(old[i], { y: -2 }, ms, k.ease.in); old[i].visible = false; neu[i].visible = true; neu[i].position.y = 3.4; k.state(neu[i], 'dead'); await k.move(neu[i], { y: Y + .1 }, ms + 120, k.ease.bounce); };
    const on = i => { ver[i] = 'new'; k.state(neu[i], good ? null : 'hot'); paint(); if (good) k.puff([SX[i], 2, Z + .4], { n: 8, color: [C.mint, C.yellow] }); else { k.puff([SX[i], 1.8, Z + .5], { n: 10, color: C.red }); k.shake(neu[i]); } };
    const ask = async i => { light(i, C.yellow); tag[i].text('Khỏe chưa?').cls('yel'); await k.send(road[i], { color: C.yellow, speed: 7, size: .19 }); await k.wait(180); await k.send(road[i], { color: good ? C.mint : C.red, speed: 7, size: .19, rev: true }); light(i, good ? C.mint : C.red); return good; };
    const run = () => k.run(async () => {
      reset(); await k.wait(250);
      if (mode === 'all') {
        k.note('Tắt cả bốn máy để cài bản mới. Tiệm đóng cửa.', 'bad'); await Promise.all(SX.map((_, i) => off(i, 800))); await k.wait(1500); SX.forEach((_, i) => on(i)); await k.wait(800);
        k.note(good ? 'Xong, bản mới chạy tốt. Nhưng khách đã đứng ngoài khoảng 2 phút, lần ra bản nào cũng vậy.' : 'Mở cửa lại thì cả bốn máy đều hỏng, không còn máy cũ nào để đỡ.', 'bad'); return;
      }
      if (mode === 'blind') {
        k.note('Thay từng máy, cài xong là sang máy kế, không hỏi máy mới có chạy không.');
        for (let i = 0; i < N; i++) { await off(i, 340); on(i); if (!good && i === 1) k.note('Đã hỏng hai máy mà vẫn thay tiếp, vì không ai kiểm.', 'bad'); await k.wait(520); }
        await k.wait(300); k.note(good ? 'Lần này may, bản mới tốt nên không ai thấy gì. Gặp bản hỏng thì sao?' : 'Bốn máy đều nhận bản hỏng. Thay dần mà không hỏi thăm thì chỉ là hỏng từ từ.', good ? '' : 'bad'); return;
      }
      k.note('Thay một máy, hỏi “khỏe chưa”, khỏe mới cho nhận khách và đi tiếp.');
      for (let i = 0; i < N; i++) {
        await off(i, 340); if (await ask(i)) { on(i); await k.wait(260); continue; }
        ver[i] = 'out'; paint(); k.state(neu[i], 'hot'); k.shake(neu[i]); k.note('Máy 1 không trả lời. Dừng ở đây, không thay thêm máy nào.'); await k.wait(1900);
        k.note('Khách không gặp lỗi nào: ba máy cũ vẫn bán. Sửa bản mới rồi ra lại.', 'good'); return;
      }
      await k.wait(300); k.note('Đổi xong bốn máy mà lúc nào cũng còn ít nhất ba máy phục vụ.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.15, .3], box: [10.4, 3, 5.6], az: 0, pol: 1.05, tall: { box: [10, 2.8, 5.8], az: 0, pol: .86 } },
      stats: [['up', 'Máy khỏe'], ['err', 'Khách thấy'], ['done', 'Đã thay']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách thay', options: [['all', 'Tắt hết'], ['blind', 'Thay dần'], ['ask', 'Thay + hỏi thăm']], value: 'all' },
        { type: 'seg', id: 'good', label: 'Bản mới', options: [['yes', 'Bản mới tốt'], ['no', 'Bản mới hỏng']], value: 'yes' },
        { type: 'btn', id: 'go', label: 'Ra bản mới', main: true },
      ],
      hello: 'Bốn máy đang bán bản v60. Bấm “Ra bản mới” xem khách có phải chờ không.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ all: 'Tắt cả bốn máy, cài, rồi mở lại.', blind: 'Thay lần lượt từng máy, nhưng không kiểm máy mới.', ask: 'Thay lần lượt, máy mới phải trả lời “khỏe” thì mới đi tiếp.' }[v]); } if (id === 'good') { good = v === 'yes'; k.run(async () => reset()); k.note(good ? 'Bản v61 chạy tốt.' : 'Bản v61 mở không lên. Chưa ai biết chuyện này.'); } if (id === 'go') run(); },
    };
  },
};
