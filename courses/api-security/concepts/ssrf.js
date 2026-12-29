// Sân của hãng nhìn từ trên: khách nhờ xe của hãng đi lấy ảnh, địa chỉ lại chỉ vào phòng trong.
export default {
  real: 'Nhờ xe của hãng đi hộ',
  map: [['Phiếu ghi nơi cần tới', 'URL do khách đưa'], ['Xe của hãng, cửa nào cũng mở', 'Máy chủ đứng trong mạng nội bộ'], ['Sổ nơi được đi, soát từng chặng', 'Allowlist, kiểm IP ở mỗi lần chuyển hướng'], ['Rào chắn trước phòng trong', 'Chốt mạng đi ra (egress)']],
  plain: 'Hãng có chú lái xe, cửa nào trong nhà cũng mở cho chú. Có người nhờ: “Chú lấy giùm con món đồ ở phòng trong”. Chú đi lấy thật! Nên phải đưa chú tờ giấy ghi mấy chỗ được đi, chỗ khác thì thôi.',
  kid: ['Sao người xấu không tự vào phòng đó mà lấy ạ?',
    ['Vì họ tới thì cửa khóa. Cửa chỉ mở cho xe của hãng, nên họ nhờ xe đi giùm.', '“Ra là mượn chú để qua cửa!” Đúng rồi, xe là người nhà nên không ai hỏi.'],
    ['Vì service nội bộ chỉ nhận request từ trong VPC, nên họ mượn server gọi hộ.', '“Vê-pi-xi là ở đâu ạ?” Đúng, nhưng toàn tên. Kể chuyện cửa mở cho xe nhà mình thôi.'],
    ['Vì phòng đó xa quá, đi bộ thì mỏi chân. Có xe của hãng chở thì nhanh hơn nhiều.', '“Vậy họ đi xe riêng cũng vào được ạ?” Không, xe riêng tới nơi cửa vẫn khóa. Khác ở chỗ xe của ai.']],
  gaps: [
    ['Có tờ giấy ghi chỗ được đi rồi, sao phải xem lại dọc đường?', 'Tới nơi, người ta có thể chỉ sang chỗ khác. Không xem lại thì xe rẽ thẳng vào phòng trong.', 'Chọn “Soát lúc đi”, bấm “Nhờ đi vòng”.'],
    ['Tên nghe rất đẹp mà chỗ thật là phòng trong thì sao?', 'Đừng tin cái tên. Tra xem nó dẫn tới đâu thật, rồi mới cho xe chạy.', 'Chọn “Soát lúc đi”, bấm “Nhờ ảnh lạ”.'],
    ['Lỡ chú lái xe quên xem thì sao?', 'Còn cái rào trước phòng trong. Rào luôn hạ, không cần biết chú nhớ hay quên.', 'Chọn “Soát từng chặng” để thấy rào hạ xuống.'],
  ],
  when: ['Lấy ảnh đại diện, xem trước đường dẫn, nhập tệp từ URL', 'Khách tự khai địa chỉ nhận webhook', 'Máy chủ mở trang của khách để dựng PDF hay chụp hình'],
  cost: ['Danh sách nơi được đi phải có người giữ, thêm đối tác là thêm dòng', 'Buộc phải cho đi mọi nơi thì kiểm IP ở từng lần nối, mã khó hơn', 'Chốt đi ra là thêm một chỗ phải chạy, theo dõi và xin mở khi cần'],
  numbers: [['Kiểm lại địa chỉ', 'mỗi lần rẽ'], ['Tự đi theo chuyển hướng', 'nên tắt'], ['OWASP Top 10 2025', 'nằm trong A01']],
  say: 'SSRF là khách mượn máy chủ của mình để gọi vào chỗ họ không tới được. Có danh sách nơi được đi thì tôi dùng danh sách. Không thì phân giải tên, chặn dải nội bộ, nối đúng IP vừa kiểm, và kiểm lại ở từng lần chuyển hướng. Ngoài mã còn có chốt mạng đi ra. Đổi lại phải nuôi danh sách và chốt đó.',
  deep: [
    ['Kiểm tên miền xong rồi mới gọi, còn hở gì?', 'Tên có thể trỏ sang IP khác giữa lúc kiểm và lúc gọi (DNS rebinding). Nên phân giải một lần, kiểm mọi IP trả về, cả IPv4 lẫn IPv6, rồi nối đúng IP đó mà vẫn giữ tên miền cho TLS và Host.'],
    ['Webhook thì khách tự khai địa chỉ, lấy đâu ra danh sách?', 'Chặn dải nội bộ, chỉ cho HTTPS và cổng quen, tắt chuyển hướng, giới hạn thời gian và cỡ trả lời. Cho các cuộc gọi này đi qua một proxy riêng, ở vùng mạng không thấy dịch vụ nội bộ. Đừng trả nguyên nội dung hay lỗi về cho khách.'],
    ['Chạy trên AWS thì lo thêm gì?', 'Máy ảo EC2 có một địa chỉ nội bộ, phát thông tin đăng nhập tạm của vai (role) gắn vào máy. Bắt buộc IMDSv2: phải xin mã bằng một lệnh PUT kèm header riêng, kiểu nhờ lấy hộ thường không làm được. Đây là lớp phụ, nên vẫn phải kiểm địa chỉ và giữ quyền IAM thật hẹp.'],
  ],
  quiz: [
    { q: 'Tính năng xem trước đường dẫn chặn mọi URL chứa tên máy nội bộ, vậy mà dịch vụ trong nhà vẫn bị gọi tới. Vì sao?', a: ['Tên miền bên ngoài trỏ về IP nội bộ', 'Danh sách tên bị cấm chưa đủ dài', 'Dịch vụ nội bộ chưa bật HTTPS'], ok: 0, why: 'Tên chỉ là cái nhãn, ai có tên miền cũng trỏ được đi bất cứ đâu. Phải kiểm IP sau khi phân giải. Cấm thêm tên thì họ dùng tên khác, hay ghi thẳng IP. HTTPS che đường đi chứ không chặn người gọi.' },
    { q: 'Ảnh nằm ở một nơi trong danh sách, nhưng nơi đó trả về lệnh chuyển hướng. Mã lấy ảnh nên làm gì?', a: ['Đi theo luôn, vì nơi đó đã được duyệt', 'Đi theo nếu địa chỉ mới cũng là HTTPS', 'Dừng lại, soát địa chỉ mới rồi mới đi'], ok: 2, why: 'Duyệt một nơi không có nghĩa là duyệt mọi chỗ nơi đó chỉ tới. HTTPS chỉ nói đường đi được mã hóa, không nói đích có được phép hay không. Mỗi chặng là một địa chỉ mới, phải soát như lần đầu.' },
    { q: 'Mã đã kiểm URL cẩn thận. Vì sao vẫn nên có chốt mạng đi ra?', a: ['Để các cuộc gọi ra ngoài nhanh hơn', 'Vì chỉ cần sót một chỗ gọi là lọt', 'Vì trong mã không xem được IP đích'], ok: 1, why: 'Thư viện mới, dịch vụ mới, một hàm quên gọi phần kiểm: chốt mạng vẫn chặn. Nó không làm nhanh hơn. Trong mã vẫn xem được IP, chỉ là khó làm đúng ở mọi chỗ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, F = Y + .06, WALL = '#f6efdf';
    k.platform(10.6, 6, '#cbd9c2', Y);
    // Sân trong tường rào, có cửa nhận phiếu bên trái và cổng ra bên phải
    k.build([[G.box(5.3, .08, 5.6, .03), '#ecdcc0', -.45, Y + .02, -.1], [G.box(5.5, .8, .18, .05), WALL, -.45, Y + .4, -2.9], [G.box(.18, .8, 3.1, .05), WALL, -3.1, Y + .4, -1.4], [G.box(.18, .8, .9, .05), WALL, -3.1, Y + .4, 2.25], [G.box(.18, .8, 3.1, .05), WALL, 2.2, Y + .4, -1.4], [G.box(.18, .8, .7, .05), WALL, 2.2, Y + .4, 2.35], [G.box(5.5, .3, .18, .05), WALL, -.45, Y + .15, 2.7],
      [G.box(.5, .7, 1.6, .05), C.wood, -3.1, Y + .35, 1], [G.box(.7, .1, 1.7, .03), C.white, -3.1, Y + .74, 1], [G.box(.24, 1.3, .24, .05), C.mint, 2.2, Y + .65, .1], [G.box(.24, 1.3, .24, .05), C.mint, 2.2, Y + .65, 2.1], [G.box(2.6, .02, .9, .01), '#ddcbaa', 3.4, Y + .01, 1.1]]);
    // Phòng trong: vách kính, giữa phòng là chìa kho
    const RX = .55, RZ = -1.55, inner = k.build([[G.box(2.7, .1, 1.9, .03), C.purple, 0, .05, 0], [G.box(2.7, 1.5, .14, .04), C.purple, 0, .8, -.9], [G.box(.14, 1.5, 1.9, .04), C.purple, -1.3, .8, 0], [G.box(.14, 1.5, 1.9, .04), C.purple, 1.3, .8, 0], [G.box(.72, 1.3, .08, .03), '#d8f1f7', -.92, .7, .9, { f: 'glass' }], [G.box(.72, 1.3, .08, .03), '#d8f1f7', .92, .7, .9, { f: 'glass' }], [G.box(2.7, .14, .16, .04), C.purple, 0, 1.46, .9], [G.cyl(.34, .4, .5), C.white, 0, .35, -.1]]);
    inner.position.set(RX, F, RZ);
    const door = k.build([[G.box(1.1, 1.3, .1, .04), C.dark, 0, .7, 0], [G.cyl(.09, .09, .14, 12), C.yellow, .32, .7, .02, { rx: Math.PI / 2 }]]); inner.add(door); door.position.z = .9;
    const lamp = k.mesh(G.sph(.12), C.red, { emissive: C.red, glow: .8 }); inner.add(lamp); lamp.position.set(0, 1.68, .9);
    const key = k.build([[G.torus(.24, .08), C.yellow, 0, .62, 0], [G.box(.13, .66, .12, .03), C.yellow, 0, .1, 0], [G.box(.26, .11, .12, .03), C.yellow, .14, -.16, 0], [G.box(.2, .11, .12, .03), C.yellow, .12, .04, 0]]);
    // Rào mạng trước phòng trong
    const bar = k.build(() => { const p = [[G.box(.16, .9, .16, .04), C.dark, -1, .4, 0], [G.box(.16, .9, .16, .04), C.dark, 1, .4, 0]]; for (let i = 0; i < 7; i++) for (const y of [.38, .7]) p.push([G.box(.27, .15, .1, .02), i % 2 ? '#ffffff' : C.orange, -.81 + i * .27, y, 0]); return p; });
    bar.position.set(RX, F, -.25);
    // Chốt soát lúc xe xuất phát, kèm sổ nơi được đi
    const post = k.build([[G.box(.26, .9, .26, .05), C.mint, 0, .45, 0], [G.box(1.5, .1, .1, .03), C.woodDark, .1, .5, .3]]); post.position.set(-.75, F, 2.1);
    const arm = k.build([0, 1, 2, 3].map(i => [G.box(.1, .13, .4, .02), i % 2 ? '#ffffff' : C.mint, 0, 0, -.2 - i * .4])); post.add(arm); arm.position.set(0, .72, -.1);
    const list = k.sign('Được đi:\nKho ảnh', 2, 1, { bg: C.white, fg: C.navy }); post.add(list); list.position.set(.1, .78, .45); list.rotation.x = -.5;
    // Kho ảnh ở ngoài phố và tấm biển chỉ đường
    const photo = k.build([[G.box(1.9, 1.3, 1.3, .06), C.white, 0, .65, 0], [G.roof(2.2, .7, 1.7), C.sky, 0, 1.64, 0], [G.box(.5, .8, .06, .02), C.blue, -.5, .42, .66], [G.box(.86, .66, .06, .02), C.wood, .34, .72, .66], [G.box(.72, .52, .04, .01), '#bfe3ef', .34, .72, .7], [G.cone(.2, .3, 4), C.mint, .3, .64, .73, { sz: .1 }], [G.sph(.07, 10), C.yellow, .55, .86, .73, { sz: .3 }]]);
    photo.position.set(4, Y, -1.2);
    const pole = k.build([[G.cyl(.06, .07, 1.1, 10), C.woodDark, 0, .55, 0]]); pole.position.set(4.2, Y, 2.6); const turn = k.sign('← Qua\nphòng trong', 2, .94, { bg: C.orange }); pole.add(turn); turn.position.set(-.05, 1.05, .22); turn.rotation.x = -.35;
    const pic = k.build([[G.box(.7, .56, .08, .03), C.wood, 0, 0, 0], [G.box(.58, .44, .06, .02), '#bfe3ef', 0, 0, .03], [G.cone(.16, .24, 4), C.mint, -.04, -.06, .06, { sz: .1 }]]);
    const guest = k.person(C.orange, { hair: '#4b2f2a' }); guest.position.set(-4.35, Y, 1.05); guest.rotation.y = 1.15;
    const van = k.truck(C.mint), slip = k.sign('', 2.6, 1.04, { bg: C.yellow }); slip.rotation.x = -.45;

    let mode = 'open', lost = false, cargo = null; const HX = -1.95, HZ = 1.05;
    const vl = k.explain(van, 'Xe của hãng', 'là máy chủ. Đi trong sân thì cửa nào cũng mở cho nó.', { y: 1.35 });
    k.explain(inner, 'Phòng trong', 'người ngoài tới thì khóa, xe của hãng tới thì tự mở.', { y: 1.95 });
    k.explain(photo, 'Kho ảnh', 'nơi quen, nằm ngoài phố. Đây mới là chỗ cần tới.', { y: 2.15 });
    k.explain(guest, 'Khách', 'không vào sân được, chỉ đưa phiếu nhờ xe đi hộ.', { y: 1.4 });
    const bl = k.explain(bar, 'Rào mạng', 'chặn xe chạy vào phòng trong, dù phần soát phiếu có quên.', { y: 0, z: 1 });

    const stats = (w, tone) => { k.stat('where', w, tone); k.stat('key', lost ? 'Lộ rồi' : 'Còn nguyên', lost ? 'bad' : 'good'); };
    const ride = () => { const p = van.position; slip.position.set(p.x, F + 1.95, p.z); if (cargo) cargo.position.set(p.x, F + 1.35, p.z); };
    const drive = async (...pts) => {
      for (const [x, z] of pts) {
        const dx = x - van.position.x, dz = z - van.position.z, L = Math.hypot(dx, dz), a = van.rotation.y; if (L < .05) continue; let ry = Math.atan2(-dz, dx); ry = a + Math.atan2(Math.sin(ry - a), Math.cos(ry - a));
        if (Math.abs(ry - a) > .05) await k.move(van, { ry }, 160);
        await Promise.all([k.move(van, { x, z }, 260 + L * 130), k.tween(260 + L * 130, ride)]);
      }
    };
    const note = on => { slip.visible = on; vl.show(!on && !cargo); };
    const lampTo = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); };
    const reset = () => {
      lost = false; cargo = null; van.position.set(HX, F, HZ); van.rotation.y = 0; door.position.x = 0; lampTo(C.red); key.position.set(RX, F + .95, RZ - .1); key.rotation.y = .3; key.scale.setScalar(1); pic.visible = false; note(false); pole.visible = false;
      post.visible = mode !== 'open'; arm.rotation.x = 0; bar.visible = mode === 'each'; bl.show(mode === 'each'); stats('Chưa đi');
    };
    const load = async (o, from) => { o.visible = true; slip.visible = false; vl.show(false); o.position.set(...from); await k.hop(o, { x: van.position.x, y: F + 1.35, z: van.position.z }, .7, 480); cargo = o; };
    const home = async () => { note(false); await drive([van.position.x, HZ], [HX, HZ]); const o = cargo; cargo = null; note(false); if (o) await k.hop(o, { x: -3.7, y: Y + .6, z: 2.1 }, .9, 520); };
    const steal = async () => {
      await drive([RX, HZ], [RX, .42]); lampTo(C.mint); k.note('Phòng trong thấy xe nhà mình, tự mở cửa.', 'bad'); await k.move(door, { x: -.84 }, 380); stats('Phòng trong', 'bad'); note(false);
      await load(key, key.position.toArray()); await home(); lost = true; stats('Phòng trong', 'bad'); k.puff([-3.7, 1, 2.1], { color: C.yellow, n: 10 });
    };
    const ask = kind => k.run(async () => {
      reset(); pole.visible = kind === 'loop'; slip.set(kind === 'odd' ? 'Lấy ảnh ở\n‹địa chỉ lạ›' : 'Lấy ảnh ở\nkho ảnh', C.yellow, C.navy); note(true); slip.position.set(-3.9, 2.15, 1.05); k.note(kind === 'odd' ? 'Khách đưa phiếu, nhờ xe lấy ảnh ở một địa chỉ lạ.' : 'Khách nhờ xe lấy ảnh ở kho ảnh quen.');
      await k.wait(800); await k.hop(slip, { x: HX, y: F + 1.95, z: HZ }, .5, 520);
      if (mode !== 'open') {
        await drive([-1.75, HZ]); k.note('Tra xem địa chỉ dẫn tới đâu thật, rồi so với sổ.'); await k.wait(900);
        if (kind === 'odd') { slip.set('Thật ra là\nphòng trong', C.red, '#fff'); k.note('Chỗ thật là phòng trong, không có trong sổ.', 'bad'); await k.shake(van, 600, .05); await k.wait(700); stats('Bị chặn', 'good'); note(false); k.note('Xe không đi. Chìa trong phòng còn nguyên.', 'good'); return; }
        k.note('Có trong sổ, mời xe đi.'); await k.move(arm, { rx: 1.35 }, 320);
      }
      if (kind === 'odd') { k.note('Phiếu bảo đi đâu, xe đi đó.'); await steal(); k.note('Khách đứng ngoài mà có được chìa phòng trong.', 'bad'); return; }
      await drive([3.45, HZ]); stats('Kho ảnh', 'good');
      if (kind === 'loop') {
        k.note('Tới nơi thì có tấm biển chỉ ngược vào phòng trong.'); slip.set('Đi tiếp tới\nphòng trong', C.orange, C.navy); await k.wait(900);
        if (mode !== 'each') { k.note('Lúc đi đúng sổ, lúc rẽ thì không ai soát lại.', 'bad'); await steal(); k.note(mode === 'chk' ? 'Soát một lần chưa đủ: chỗ rẽ mới là chỗ bị lừa.' : 'Đi vòng qua chỗ quen, cuối cùng vẫn mất chìa.', 'bad'); return; }
        slip.set('Không có\ntrong sổ', C.red, '#fff'); k.note('Địa chỉ mới thì soát lại như lần đầu: dừng.', 'good'); await k.shake(van, 550, .05); await k.wait(500); stats('Dừng ở chỗ rẽ', 'good'); await home(); k.puff([RX, 1, -.4], { color: C.mint, n: 8 }); k.note('Lỡ quên soát thì rào trước phòng vẫn đang hạ.', 'good'); return;
      }
      await load(pic, [4.3, 1, -.4]); await home(); k.note('Đi đúng chỗ, mang về đúng tấm ảnh.', 'good');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('open');

    return {
      fit: { center: [0, .7, 0], box: [10, 2.2, 5.4], az: .1, pol: .88, tall: { box: [9.8, 1.9, 5], az: .03, pol: .84 } },
      stats: [['where', 'Xe tới'], ['key', 'Chìa phòng trong']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Bảo đâu đi đó'], ['chk', 'Soát lúc đi'], ['each', 'Soát từng chặng']], value: 'open' },
        { type: 'btn', id: 'odd', label: 'Nhờ ảnh lạ', main: true },
        { type: 'btn', id: 'loop', label: 'Nhờ đi vòng' },
        { type: 'btn', id: 'ok', label: 'Nhờ ảnh thật' },
      ],
      hello: 'Bấm “Nhờ ảnh lạ” rồi nhìn xe chạy đi đâu.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ open: 'Phiếu ghi đâu xe chạy tới đó, không ai xem lại.', chk: 'Xe chỉ đi nơi có trong sổ, soát một lần lúc đi.', each: 'Rẽ đâu cũng soát lại, thêm rào trước phòng trong.' }[v]); }
        if (id === 'odd' || id === 'loop' || id === 'ok') ask(id);
      },
      tick(dt, t) { guest.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
