// Lễ tân xếp bàn. File này cũng xuất hai món dùng lại ở các bài mở rộng: quầy pha (counter) và mô phỏng khách xếp hàng (queueSim).

/** Quầy có nhân viên, mặt trước nhìn về +z. .lamp là đèn báo, .down(bool) là mất điện. */
export function counter(k, color, { hat = 'cap', name = 'q' } = {}) {
  const { G, C } = k, B = (w, h, d) => new k.THREE.BoxGeometry(w, h, d);
  const desk = k.build(() => {
    const p = [[G.box(1.4, .84, .56, .05), color, 0, .42, .1], [G.box(1.56, .09, .74, .04), C.wood, 0, .88, .1], [B(1.1, .5, .03), '#ffffff', 0, .44, .385],
      [G.cyl(.045, .045, 2.2, 10), C.white, -.7, 1.1, -.2], [G.cyl(.045, .045, 2.2, 10), C.white, .7, 1.1, -.2], [G.cyl(.15, .15, .4, 18), C.gray, .48, 1.13, .06, { f: 'metal' }], [G.dome(.15), C.gray, .48, 1.33, .06, { f: 'metal' }], [B(.05, .05, .14), C.dark, .48, 1.05, .25],
      [G.cyl(.09, .07, .2, 14), '#ffe1c2', -.5, 1.03, .16], [G.cyl(.09, .07, .2, 14), '#ffe1c2', -.3, 1.03, .06]];
    for (let i = 0; i < 6; i++) p.push([B(.27, .05, .95), i % 2 ? '#ffffff' : color, -.675 + i * .27, 2.26, -.06, { rx: .2 }]);
    return p;
  }, 'lbq' + color + name);
  const who = k.person(color === C.yellow ? C.orange : color, { hat, hatColor: C.white }); who.position.set(0, .34, -.52);
  const lamp = k.mesh(G.sph(.13, 14), '#ffffff', { emissive: C.mint, glow: 1.1 }); lamp.position.set(0, 2.5, -.14);
  lamp.castShadow = false;
  const g = k.group(desk, who, lamp);
  return { g, who, lamp, light: c => { lamp.material.emissive.set(c); }, down: b => { k.state(desk, b ? 'dead' : null); k.state(who, b ? 'dead' : null); lamp.material.emissive.set(b ? C.red : C.mint); } };
}

/** Màn hẹp: các dãy nằm sát nhau nên nhãn xếp so le hai cột. */
export const stagger = (k, i, y) => k.stage.w < 700 ? { y, x: i % 2 ? 2 : -.95 } : { y };

/** Khách tự đi, xếp hàng, được phục vụ rồi về. Mọi khách trong 2 draw call, không cấp phát mỗi khung. */
export function queueSim(k, { max = 36, lanes, entry, gate, pick, slot, out, cap = 8, floor = .14, speed = 3.6 }) {
  const crowd = k.crowd(max), st = new Uint8Array(max), x = new Float32Array(max), z = new Float32Array(max), lane = new Int8Array(max), tm = new Float32Array(max), ry = new Float32Array(max), p = [0, 0];
  const B = crowd.body.mesh.instanceMatrix, H = crowd.head.mesh.instanceMatrix, cols = [k.C.yellow, k.C.pink, k.C.mint, k.C.sky, k.C.orange, k.C.white];
  const mat = (a, o, X, Y, Z, r, s) => { const c = Math.cos(r) * s, n = Math.sin(r) * s; a[o] = c; a[o + 2] = -n; a[o + 5] = s; a[o + 8] = n; a[o + 10] = c; a[o + 12] = X; a[o + 13] = Y; a[o + 14] = Z; };
  const q = lanes.map(() => []);
  const S = {
    q, done: 0, fail: 0, dead: lanes.map(() => false),
    spawn() { const i = st.indexOf(0); if (i < 0) return; st[i] = 1; x[i] = entry[0]; z[i] = entry[1] + ((i % 5) - 2) * .22; tm[i] = 0; crowd.color(i, cols[i % 6]); },
    /** Đuổi hết khách ở một hàng (máy vừa chết). */
    drop(l) { for (const i of q[l]) quit(i); q[l].length = 0; },
    clear() { st.fill(0); q.forEach(a => { a.length = 0; }); S.done = S.fail = 0; },
  };
  const quit = i => { st[i] = 5; S.fail++; crowd.color(i, k.C.red); };
  const goTo = (i, tx, tz, dt) => { const dx = tx - x[i], dz = tz - z[i], d = Math.hypot(dx, dz), m = speed * dt; if (d <= m) { x[i] = tx; z[i] = tz; return true; } x[i] += dx / d * m; z[i] += dz / d * m; ry[i] = Math.atan2(dx, dz); return false; };
  crowd.head.mesh.castShadow = false;
  // Khách di chuyển liên tục: hình cầu bao cố định để chạm trúng
  crowd.body.mesh.boundingSphere = new k.THREE.Sphere(new k.THREE.Vector3(), 30);
  k.tap(crowd.body.mesh, () => k.note('Mỗi khách là một request. Khách đỏ là request bị lỗi.'));
  S.step = (dt, t) => {
    let hi = 0;
    for (let i = 0; i < max; i++) {
      let there = false, s = 1;
      if (st[i] === 1) { if ((there = goTo(i, gate[0], gate[1], dt))) { const l = pick(i); lane[i] = l; if (l < 0 || q[l].length >= cap) quit(i); else { q[l].push(i); st[i] = 2; } } }
      else if (st[i] === 2) {
        const l = lane[i], n = q[l].indexOf(i); slot(l, n, p); there = goTo(i, p[0], p[1], dt);
        if (there) { ry[i] = Math.PI / 2; if (S.dead[l]) { q[l].splice(n, 1); quit(i); S.onDead?.(l); } else if (n === 0) { tm[i] += dt * lanes[l].rate; if (tm[i] >= 1) { q[l].shift(); st[i] = 3; S.done++; S.onDone?.(l); } } }
      } else if (st[i] === 3) { slot(lane[i], 0, p); if ((there = goTo(i, p[0], p[1] + .78, dt))) st[i] = 4; }
      else if (st[i] === 4) { slot(lane[i], 0, p); if ((there = goTo(i, out, p[1] + .78, dt))) st[i] = 0; }
      else if (st[i] === 5) { if ((there = goTo(i, entry[0], entry[1] + 1.5, dt))) st[i] = 0; }
      if (st[i]) hi = i + 1; else s = 1e-5;
      const y = floor + (there || !st[i] ? 0 : Math.abs(Math.sin(t * 11 + i)) * .06);
      mat(B.array, i * 16, x[i], y, z[i], ry[i], s); mat(H.array, i * 16, x[i], y, z[i], ry[i], s);
    }
    crowd.body.mesh.count = crowd.head.mesh.count = hi;
    B.needsUpdate = H.needsUpdate = true;
  };
  k.live = true;
  return S;
}

export default {
  real: 'Nhà hàng',
  map: [['Lễ tân đứng cửa', 'Load balancer'], ['Từng quầy pha', 'Từng server'], ['Gõ cửa hỏi thăm quầy', 'Health check'], ['Cách chọn quầy', 'Thuật toán chia tải']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Nhà hàng có nhiều quầy. Cô lễ tân đứng ở cửa, thấy quầy nào rảnh thì dẫn khách tới. Quầy nào hỏng thì cô không dẫn tới nữa.',
  kid: ['Sao khách không tự chọn quầy ạ?',
    ['Vì khách đứng ngoài không thấy quầy nào đông, sẽ dồn hết vào một chỗ.', '“Na cũng hay chạy vào quầy đầu tiên!”'],
    ['Vì client không biết trạng thái từng node nên cần routing hợp lý hơn.', '“Nốt nhạc hả chú?” Đúng, nhưng nghe chưa ra chuyện gì. Thử kể về người khách đứng ngoài cửa.'],
    ['Vì khách không được phép tự đi vào quầy, vào là bị phạt tiền rất nặng.', '“Sao lại phạt ạ?” Không ai phạt cả. Khách chỉ không biết quầy nào đang rảnh.']],
  gaps: [
    ['Sao cô biết quầy nào hỏng?', 'Cứ vài giây cô gõ cửa hỏi thăm. Vài lần không ai đáp thì cô gạch tên quầy đó.', 'Bấm “Tắt / bật quầy” rồi “Khách ùa vào”.'],
    ['Chia lần lượt mà gặp khách gọi cả mâm cỗ thì sao?', 'Quầy đó kẹt lâu mà vẫn bị giao thêm. Khi đó nên giao cho quầy ít việc nhất.', 'So “Lần lượt” với “Ít việc nhất”.'],
    ['Cô lễ tân ốm thì sao ạ?', 'Không ai vào được. Nên phải có hai cô thay nhau.'],
  ],
  when: ['Có từ 2 server trở lên', 'Muốn máy hỏng mà khách không biết', 'Muốn cập nhật từng máy, không phải dừng web'],
  cost: ['Thêm một chặng, trễ thêm ~1 ms', 'Chính nó cũng cần bản dự phòng', 'Server phải stateless thì chia mới thoải mái'],
  numbers: [['Trễ thêm mỗi yêu cầu', '~1 ms'], ['Health check thường mỗi', '~5–10 giây']],
  say: 'Tôi đặt load balancer trước cụm server, chia theo ít kết nối nhất vì các yêu cầu nặng nhẹ khác nhau. Health check sẽ tự loại máy hỏng ra khỏi vòng chia.',
  deep: [
    ['Tầng 4 khác tầng 7 thế nào?', 'L4 chia theo IP và cổng, rất nhanh. L7 đọc được đường dẫn, header, cookie nên định tuyến thông minh hơn, nhưng tốn CPU hơn.'],
    ['Load balancer chết thì sao?', 'Chạy ít nhất hai cái: một cái chính, một cái chờ giành lấy IP chung, hoặc dùng dịch vụ của cloud đã có sẵn nhiều bản.'],
    ['Khi nào round robin là đủ?', 'Khi các máy giống nhau và yêu cầu tốn công như nhau. Có yêu cầu lâu như upload, WebSocket thì chọn least connections.'],
  ],
  quiz: [
    { q: 'Một server vẫn bật nhưng trả lỗi 500 liên tục. Load balancer nên biết bằng cách nào?', a: ['Gọi thử một đường dẫn của app', 'Xem máy có còn bật không', 'Đếm số khách trên từng máy'], ok: 0, why: 'Health check gọi đều vào một đường dẫn như /health. Trả lỗi vài lần liền thì máy bị loại khỏi vòng chia.' },
    { q: 'Yêu cầu có cái mất 10 ms, có cái mất 30 giây. Chia kiểu nào hợp hơn?', a: ['Lần lượt từng máy một', 'Máy đang ít kết nối nhất', 'Luôn gửi vào máy đầu tiên'], ok: 1, why: 'Chia lần lượt chỉ đếm số lượt, nên máy dính nhiều việc nặng sẽ ùn. Least connections nhìn vào việc đang làm dở.' },
    { q: 'Vẽ 3 server và 1 load balancer. Người phỏng vấn hỏi điểm chết duy nhất nằm ở đâu?', a: ['Ở server thứ ba', 'Không có điểm nào', 'Ở load balancer'], ok: 2, why: 'Mất load balancer là mất hết đường vào. Cần thêm một bản dự phòng hoặc dùng loại có sẵn nhiều bản.' },
  ],

  demo(k) {
    const { G, C } = k, LZ = [-2.7, -.9, .9, 2.7], N = 4, colors = [C.pink, C.sky, C.mint, C.yellow];
    k.platform(12.6, 8, '#f6ead3', .14);
    const lanes = LZ.map((z, i) => ({ rate: i === 2 ? .2 : .72 }));
    const Q = LZ.map((z, i) => { const c = counter(k, colors[i]); c.g.position.set(4.3, .14, z); c.g.rotation.y = -Math.PI / 2; return c; });
    // Vạch hàng trên sàn và cửa vào
    k.build(LZ.flatMap(z => [[G.box(5.4, .02, .05, .01), '#dcc9a3', .6, .15, z - .46], [G.box(5.4, .02, .05, .01), '#dcc9a3', .6, .15, z + .46]]));
    k.build([[G.box(.18, 2.3, .18, .04), C.navy, -5.4, 1.28, -1.1], [G.box(.18, 2.3, .18, .04), C.navy, -5.4, 1.28, 1.1], [G.box(.24, .34, 2.6, .06), C.yellow, -5.4, 2.5, 0], [G.box(1, .03, 1.9, .01), C.red, -5, .155, 0]]);
    const host = k.group(k.person(C.navy, { hair: '#6b3a2a' }), k.build([[G.box(.6, .86, .5, .05), C.woodDark, .55, .43, .55], [G.box(.72, .06, .6, .03), C.wood, .55, .9, .55, { rz: .16 }], [G.box(.4, .02, .4, .01), C.paper, .53, .94, .55, { rz: .16 }]]));
    host.position.set(-3.55, .14, -1.2);
    const hostL = k.explain(host, 'Lễ tân', () => mode === 'none' ? 'chưa có, khách chỉ biết mỗi quầy A.' : 'nhìn các hàng rồi chỉ khách tới một quầy còn sống.', { y: 1.5 });
    const lb = Q.map((c, i) => k.explain(c.g, 'Quầy ' + 'ABCD'[i], () => S.dead[i] ? 'mất điện, không phục vụ được.' : i === 2 ? 'đang dính món khó, làm chậm hơn hẳn.' : 'làm nhanh, mỗi khách hơn một giây.', stagger(k, i, 2.86)));

    let mode = 'none', rr = -1, acc = 0, burst = 0, out = lanes.map(() => false), strike = 0, clock = 0;
    const alive = i => !out[i];
    const pick = () => {
      if (mode === 'none') return 0;
      let b = -1;
      if (mode === 'rr') { for (let n = 0; n < N; n++) { rr = (rr + 1) % N; if (alive(rr)) return rr; } return -1; }
      for (let i = 0; i < N; i++) if (alive(i) && (b < 0 || S.q[i].length + (i === 2 ? .5 : 0) < S.q[b].length)) b = i;
      return b;
    };
    const S = queueSim(k, { lanes, entry: [-6, 0], gate: [-2.9, -.1], pick, out: 5.9, slot: (l, i, p) => { p[0] = 3.15 - i * .66; p[1] = LZ[l]; } });
    S.onDone = l => k.puff([3.4, 1.4, LZ[l]], { n: 4, color: C.mint, size: .06 });
    S.onDead = l => { if (mode !== 'none' && ++strike >= 1 && !out[l]) health(l); };
    const health = l => { out[l] = true; lb[l].text('ABCD'[l] + ' bị loại').cls('off'); k.note('Health check thấy quầy ' + 'ABCD'[l] + ' im lặng, lễ tân ngừng chỉ khách tới đó.', 'good'); };
    const intro = { none: ['Không có lễ tân: ai cũng dồn vào quầy A, ba quầy kia ngồi chơi.', 'bad'], rr: ['Chia lần lượt A, B, C, D. Để ý quầy C làm chậm, hàng dài ra.', ''], least: ['Chia cho quầy đang ít khách nhất. Quầy chậm tự nhận ít hơn.', 'good'] };
    const setMode = m => { mode = m; k.state(host, m === 'none' ? 'ghost' : null); hostL.text(m === 'none' ? 'Chưa có lễ tân' : 'Lễ tân').cls(m === 'none' ? 'off' : 'yel'); };
    let di = -1;
    const kill = () => {
      if (di >= 0) { Q[di].down(false); S.dead[di] = out[di] = false; lb[di].text('Quầy ' + 'ABCD'[di]).cls(''); k.note('Quầy ' + 'ABCD'[di] + ' sống lại, health check cho vào vòng chia tiếp.', 'good'); di = -1; return; }
      di = mode === 'none' ? 0 : 1; strike = 0; Q[di].down(true); S.dead[di] = true; S.drop(di); lb[di].text('ABCD'[di] + ' chết').cls('hot'); k.puff([4.3, 1.6, LZ[di]], { n: 14, color: [C.steel, C.red], up: 2.2, g: 1, life: 1.2 });
      k.note(mode === 'none' ? 'Quầy A chết và khách không biết quầy nào khác. Cả quán coi như đóng cửa.' : 'Quầy B mất điện. Vài khách đầu tiên bị lỗi…', 'bad');
    };
    setMode('none');
    return {
      fit: { center: [0, 1, 0], box: [12.4, 2.6, 7.6], az: -.42, pol: .92, tall: { center: [0, 1.5, 0], box: [12.4, 3.6, 7.6], az: -.32, pol: .78 } },
      stats: [['max', 'Hàng dài nhất'], ['done', 'Phục vụ xong'], ['fail', 'Khách bị lỗi']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách chia', options: [['none', 'Không có'], ['rr', 'Lần lượt'], ['least', 'Ít việc nhất']], value: 'none' },
        { type: 'btn', id: 'burst', label: 'Khách ùa vào', main: true },
        { type: 'btn', id: 'kill', label: 'Tắt / bật quầy' },
      ],
      hello: 'Bốn quầy, nhưng chưa ai chỉ đường. Cho khách ùa vào xem.',
      on(id, v) {
        if (id === 'mode') { if (di >= 0) kill(); setMode(v); S.clear(); rr = -1; k.note(...intro[v]); }
        if (id === 'burst') { burst = Math.min(burst + 14, 20); k.note(...intro[mode]); }
        if (id === 'kill') kill();
      },
      tick(dt, t) {
        acc += dt * (burst > 0 ? 7 : 1.1);
        if (acc >= 1) { acc -= 1; S.spawn(); if (burst > 0) burst--; }
        S.step(dt, t);
        for (let i = 0; i < N; i++) if (!S.dead[i] && S.q[i].length) Q[i].who.position.y = .34 + Math.abs(Math.sin(t * (i === 2 ? 4 : 9))) * .05;
        clock += dt; if (clock < .2) return; clock = 0;
        let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, S.q[i].length);
        k.stat('max', m + ' khách', m > 5 ? 'bad' : m > 3 ? 'warn' : 'good'); k.stat('done', S.done); k.stat('fail', S.fail, S.fail ? 'bad' : '');
      },
    };
  },
};
