export default {
  real: 'A gift stall with a hidden button',
  map: [['A wristband that follows An', 'Session cookie sent automatically'], ['A gift button that pulls a transfer slip', 'Strange page submits a form to your API'], ['Wristband stays put when others ask', 'SameSite=Lax or Strict'], ['A secret code printed on the slip', 'CSRF token']],
  plain: 'You wear a fun park wristband. A stranger offers a gift button, but a string behind it pulls a slip that changes your locker\'s owner. The desk sees the wristband and thinks you asked. Now the slip also needs a special code.',
  kid: ['The desk sees my real wristband, so what\'s wrong?',
    ['It only says who you are, not whether you want to give your locker away.', '“I only wanted the gift!”'],
    ['A cookie only proves identity, not that the user meant to send the request.', '“Can I eat a cookie?” Correct, but full of odd words. “Wristband” is enough.'],
    ['Because that wristband is fake: the stranger made a copy to trick the desk.', '“But my band is real!” Yes, it\'s real. The stranger can\'t take it, only borrow your hand to press.']],
  gaps: [
    ['Can the stranger see what\'s in my locker?', 'No, they can\'t read the answer. But once the slip arrives the owner has changed, so reading or not, it\'s too late.', 'Pick “Unprotected”, then press “Claim gift”.'],
    ['Why doesn\'t the stranger just copy that code?', 'The code is only on slips from the real desk, new each visit. The stranger can\'t see that slip, and guessing won\'t hit it.', 'Pick “Code on slip”, then press “Claim gift”.'],
    ['If the wristband stays put, can I still move my locker?', 'Yes. Press it on the company\'s page and the wristband still goes. It only stays put when someone else asks.', 'Pick “Band stays put”, then press “An moves it”.'],
  ],
  when: ['Cookie login plus actions that change data: email, ownership, payments', 'You must set SameSite=None because the page is embedded elsewhere', 'Another party holds a subdomain: SameSite treats them as family'],
  cost: ['Every form and call must carry a code. Cached pages easily hold a stale one', 'With Strict, a customer clicking an email link looks logged out', 'Never change data with GET, since Lax still sends the cookie on link clicks'],
  numbers: [['Lax still sends the cookie on', 'a link click (GET)'], ['Where the code must be checked', 'POST, PUT, PATCH, DELETE'], ['Bearer token in Authorization', 'never sent automatically']],
  say: 'Cookies are sent automatically, so a strange page can make a customer\'s browser send commands for them. I set SameSite=Lax, never change data with GET, add a CSRF token tied to the session and check Origin or Sec-Fetch-Site. The cost is every form carrying a code. XSS gets past all of these, so handle it separately.',
  deep: [
    ['With SameSite=Lax, do you still need a CSRF token?', 'You should, or check Sec-Fetch-Site with Origin, because Lax is only an extra layer. SameSite works per site, so a hijacked subdomain still counts as family, and Lax still sends the cookie on a GET link click. A cookie without SameSite is Lax in Chrome but not Firefox or Safari, so set it explicitly.'],
    ['With strict CORS, is CSRF gone?', 'No. CORS decides who may read the answer, but a form-style request still reaches the server and the command still runs. Requiring a custom header forces a preflight, but the server must actually refuse when the header is missing.'],
    ['What if you don\'t want to store tokens on the server?', 'Sign the session ID plus a random number with HMAC, put it in a cookie and send it back in the form or a header, then the server checks the signature and compares the two. Copying a cookie into the form unsigned can be beaten by anyone who can set cookies from a subdomain. Change the token after login.'],
  ],
  quiz: [
    { q: 'A customer visits a quiz page, and later their Little Lockers email has changed. The password didn\'t leak. What do you fix first?', a: ['Session cookie: set SameSite=Lax', 'CORS: tighten the known-page list', 'Password: require longer ones'], ok: 0, why: 'The strange page borrowed the existing cookie to send an email change. Lax stops the cookie going with a POST from another page. CORS only decides who reads the answer, and the password was never used.' },
    { q: 'A phone app API keeps the token in the Authorization header, no cookies. Is a CSRF token needed?', a: ['Yes, any API that changes data needs one', 'No, the token isn\'t sent automatically', 'No, app requests are hard to forge'], ok: 1, why: 'CSRF lives on identity that goes along by itself. Your own code adds the Authorization header, so a strange page can\'t borrow it. Basic auth is different: the browser attaches it, so CSRF applies. And anyone can rewrite an app\'s requests, so that isn\'t the reason.' },
    { q: 'The “Cancel rental” button is a GET link, and the session cookie is SameSite=Lax. What\'s the risk?', a: ['The cookie shows up in the page address', 'None, Lax blocks every strange page', 'A link elsewhere can still cancel it'], ok: 2, why: 'Lax still sends the cookie when a customer clicks a link to your page, so one link is enough to cancel. Change data with POST or DELETE. Cookies aren\'t in the address, so they don\'t leak that way.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14;
    k.platform(8.7, 4.5, '#e9d8ba', Y);
    // Gian quà của trang lạ: mái sọc, vòng quay, nút to
    const parts = [[G.box(2.4, .85, .8, .05), C.purple, 0, .43, 0], [G.box(2.55, .09, .95, .03), C.white, 0, .89, 0], [G.box(2.4, 1.6, .07, .02), '#efe4f0', 0, 1.65, -.36], [G.cyl(.045, .045, 1.75, 10), C.white, -1.15, 1.75, .42], [G.cyl(.045, .045, 1.75, 10), C.white, 1.15, 1.75, .42]];
    for (let i = 0; i < 8; i++) parts.push([G.box(.33, .07, 1.05, .02), i % 2 ? '#ffffff' : C.purple, -1.155 + i * .33, 2.68, .08, { rx: .22 }]);
    const booth = k.group(k.build(parts)); booth.position.set(-2.95, Y, -.85);
    const wp = [[G.cyl(.56, .56, .06, 36), C.white, 0, 0, 0, { rx: Math.PI / 2 }], [G.torus(.56, .05), C.yellow, 0, 0, .02], [G.sph(.09, 12), C.yellow, 0, 0, .06]];
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; wp.push([G.cyl(.13, .13, .04, 18), [C.pink, C.sky, C.mint, C.orange][i % 4], Math.cos(a) * .36, Math.sin(a) * .36, .03, { rx: Math.PI / 2 }]); }
    const wheel = k.build(wp); booth.add(wheel); wheel.position.set(-.5, 1.72, -.26);
    const btn = k.build([[G.cyl(.32, .36, .1), C.dark, 0, .05, 0], [G.dome(.27), C.yellow, 0, .09, 0]]); booth.add(btn); btn.position.set(.62, .93, .05);
    const ad = k.sign('Claim gift!', 1.5, .4, { bg: C.yellow, fg: C.navy }); booth.add(ad); ad.position.set(-.32, .5, .42);
    // Máy giấu: sợi dây từ nút chạy ra sau lưng gian quà
    const box = k.build([[G.box(1, .95, .7, .06), C.dark, 0, .48, 0], [G.box(.76, .07, .3, .02), '#1f2926', 0, .95, .1], [G.sph(.05, 10), C.red, .34, .7, .36, { f: 'glow' }]]); box.position.set(-.95, Y, -1.4);
    const rope = k.path([[-2.33, 1.05, -1], [-1.8, 1.25, -1.1], [-1.5, .85, -1.25], [-1.25, .75, -1.3]]); k.pipe(rope, { color: C.red, r: .035 });
    // Trang thật của Tủ Nhỏ, trong điện thoại của An
    const ph = k.build([[G.box(1.15, 1.75, .14, .1), C.dark, 0, .9, 0], [G.box(1, 1.55, .03, .05), '#fbf7ec', 0, .9, .07, { f: 'glow' }], [G.box(1, .26, .035, .02), C.mint, 0, 1.54, .07, { f: 'glow' }]]); ph.position.set(-.2, Y, 1.25); ph.rotation.y = -.12; ph.scale.setScalar(1.12);
    const nm = k.sign('Little Lockers', .7, .22, { bg: 'none', fg: '#ffffff' }), paper = k.sign('', .98, .74, { bg: 'none', fg: C.navy }), send = k.sign('Move', .66, .24, { bg: C.yellow, fg: C.navy }); ph.add(nm, paper, send); nm.position.set(0, 1.54, .095); paper.position.set(0, .98, .095); send.position.set(0, .4, .095);
    // An và vòng tay. Bản sao của vòng bay theo phiếu, như trình duyệt tự gắn cookie
    const an = k.person(C.pink, { hair: '#4b2f2a' }), ring = () => k.mesh(G.torus(.25, .055), C.mint, { emissive: C.mint, glow: .55 }), worn = ring(), copy = ring(); worn.rotation.x = Math.PI / 2; worn.position.y = .4; an.add(worn);
    const AT = [-1.55, 1.15], put = () => { an.position.set(AT[0], Y, AT[1]); an.rotation.y = .25; };
    // Quầy của hãng, dãy tủ, tủ 12 màu vàng
    const desk = k.build([[G.box(1.8, .85, .65, .06), C.white, 0, .43, 0], [G.box(1.95, .09, .8, .03), C.wood, 0, .89, 0]]); desk.position.set(1.55, Y, .95);
    const rule = k.sign('', 1.62, .46, { bg: C.mint, fg: '#ffffff' }); desk.add(rule); rule.position.set(0, .45, .34);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); clerk.position.set(1.55, Y + .3, .3);
    const bp = [[G.box(2.5, 2.1, .75, .06), C.blue, 0, 1.05, 0]], cell = i => [-.9 + (i % 4) * .6, 1.72 - (i / 4 | 0) * .66];
    for (let i = 0; i < 11; i++) { const [x, y] = cell(i); bp.push([G.box(.53, .58, .05, .03), C.sky, x, y, .38], [G.box(.05, .14, .05, .01), C.white, x + .17, y, .42]); }
    const [lx, ly] = cell(11); bp.push([G.box(.53, .58, .03, .02), '#33424f', lx, ly, .375], [G.box(.3, .28, .08, .02), C.wood, lx, ly - .12, .4]);
    const bank = k.group(k.build(bp)); bank.position.set(2.85, Y, -1.2);
    const door = k.build([[G.box(.53, .58, .05, .03), C.yellow, -.265, 0, 0], [G.box(.05, .14, .05, .01), C.white, -.44, 0, .04]]); bank.add(door); door.position.set(lx + .265, ly, .45);
    const tag = k.sign('', 1.75, .46, { bg: C.yellow, fg: C.navy }); bank.add(tag); tag.position.set(0, 2.36, .2);
    // Phiếu bay
    const form = k.sign('', 1.65, .95, { bg: C.paper, fg: C.navy }), res = k.sign('Moved\ndone', 1.3, .7, { bg: C.white, fg: C.navy });
    const P0 = [-.8, 1.85, -1.1], P1 = [-.2, 2.55, 1.35], END = [1.55, 1.8, 1.25], bad = k.path([P0, END], { lift: .75 }), good = k.path([P1, END], { lift: .5 }), back = k.path([END, [-2.9, 2, -.2]], { lift: .9 }), v = new THREE.Vector3();
    // Màn hẹp: vật nào có chữ sẵn hay quá rõ thì bỏ nhãn cho thoáng, bấm vào vẫn giải thích
    const wide = innerWidth > 600, stop = k.label([-.45, 2.95, .5], wide ? 'Held by browser, unread' : 'Browser holds it', { tone: 'yel' }).show(false);

    let mode = 'none', withBand = false;
    k.explain(booth, 'Strange page', 'looks like a gift page. Some send the slip on opening, no press needed.', { y: 2.95 });
    const hint = k.explain(box, 'String behind button', 'the gift button really pulls a slip that goes to Little Lockers.', { y: 1.12 });
    k.explain(an, 'An', () => mode === 'site' ? 'the wristband only goes when An presses on the company\'s page.' : 'logged in to Little Lockers. Every slip to the company carries the wristband.', { y: -.4, z: .1 }).show(wide);
    k.explain(ph, 'Real page', () => mode === 'code' ? 'each slip has its own printed code that strange pages can\'t read.' : 'where An actually wants to press to move a locker.', { y: -.32, z: .1 }).show(wide);
    k.explain(desk, 'Server', () => mode === 'code' ? 'checks the wristband, then the slip\'s code against the one printed for An.' : 'only checks the wristband. Real band, so it obeys.', { y: wide ? -.36 : -.6, z: .3 });
    k.explain(bank, 'Lockers', 'locker 12 holds An\'s things. Change the owner and someone else can open it.', { y: 2.75 }).show(wide);
    const owner = (n, c, tone) => { tag.set('Locker 12: ' + n, c || C.yellow, c ? '#ffffff' : C.navy); k.stat('own', n, tone); };
    const reset = () => { put(); form.visible = res.visible = copy.visible = withBand = false; for (const o of [form, res, worn, send]) o.scale.setScalar(1); clerk.position.y = Y + .3; stop.show(false); door.rotation.y = 0; btn.scale.y = 1; paper.set(mode === 'code' ? 'Locker 12\nto Binh\ncode K7F2' : 'Locker 12\nto Binh'); owner('An'); k.stat('band', 'On An\'s wrist'); k.stat('ans', 'Waiting'); };
    const follow = () => { if (withBand) copy.position.set(form.position.x - .88, form.position.y - .42, form.position.z + .04); };
    const fly = async (path, o, to, ms) => { o.visible = true; await k.tween(ms, t => { path.at(t * to, v); o.position.copy(v); if (o === form) follow(); }); };
    // Vòng tay bay từ tay An tới phiếu; giữ yên thì chỉ nhích rồi về
    const attach = async () => { const a = [an.position.x, Y + .4, an.position.z + .1], b = [form.position.x - .88, form.position.y - .42, form.position.z + .04]; copy.visible = true; await k.tween(620, t => { copy.position.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .5, a[2] + (b[2] - a[2]) * t); copy.rotation.x = Math.PI / 2 * (1 - t); }); withBand = true; k.stat('band', 'Went along'); };
    const refuse = async text => { k.stat('ans', 'Returned', 'good'); form.set(text, C.gray, C.navy); k.puff(END, { color: C.gray, n: 10 }); await k.wait(700); withBand = false; copy.visible = false; await k.move(form, { x: .7, y: .5, z: 2.1, s: .4 }, 480, k.ease.in); form.visible = false; };
    const gift = () => k.run(async () => {
      reset(); k.note('An is logged in to Little Lockers, visits a strange page and taps “Claim gift”.'); await k.hop(an, { x: -1.75, z: .4 }, .35, 450); k.tween(900, t => { wheel.rotation.z = -t * 9; }, k.ease.out); await k.tween(320, t => { btn.scale.y = 1 - Math.sin(t * Math.PI) * .5; }, k.ease.lin);
      await k.send(rope, { color: C.red, speed: 3.6, size: .1 }); form.set(mode === 'code' ? 'Move locker 12\nto: Stranger\ncode: (empty)' : 'Move locker 12\nto: Stranger'); form.position.set(P0[0], 1.1, P0[2]); form.visible = true; k.note('A string behind the button: out pops a “Move locker 12” slip.'); await k.move(form, { y: P0[1] }, 420, k.ease.back); await k.wait(650);
      if (mode === 'site') { k.note('Another page asked to send this slip, so the wristband stays on An\'s wrist.', 'good'); k.stat('band', 'Stayed put', 'good'); await k.tween(620, t => worn.scale.setScalar(1 + Math.sin(t * Math.PI) * .55)); }
      else { k.note(mode === 'code' ? 'The wristband still goes along. But the strange page lacks the code.' : 'The browser adds An\'s wristband to the slip on its own.'); await attach(); await k.wait(350); }
      await fly(bad, form, 1, 1150); k.hop(clerk, {}, .15, 300);
      if (mode === 'site') { await refuse('Who sent this?\nReturned'); k.note('No wristband on the slip: the desk doesn\'t know who, so does nothing.', 'good'); return; }
      if (mode === 'code') { await refuse('No code\nReturned'); k.note('Right wristband, no code: the desk refuses. Locker 12 is still An\'s.', 'good'); return; }
      k.note('The desk sees a real wristband and thinks An asked.'); await k.wait(600); form.visible = copy.visible = withBand = false; k.stat('ans', 'Done as asked', 'bad'); owner('Stranger', C.red, 'bad'); k.puff([3.75, .9, -.5], { color: C.red, n: 12 }); await k.tween(480, t => { door.rotation.y = t * 1.9; }); k.note('Locker 12 changed owner, and An has no idea.', 'bad'); await k.wait(900);
      await fly(back, res, .5, 750); stop.show(true); k.note('The strange page can\'t read the reply. But the job is already done.', 'bad'); await k.wait(700); await k.move(res, { y: .3, s: .3 }, 420, k.ease.in); res.visible = false;
    });
    const own = () => k.run(async () => {
      reset(); k.note('An opens the real page and moves locker 12 to Binh.'); await k.hop(an, { x: -1.2, z: 1.5 }, .5, 650); await k.tween(300, t => send.scale.setScalar(1 - Math.sin(t * Math.PI) * .2), k.ease.lin);
      form.set(mode === 'code' ? 'Move locker 12\nto: Binh\ncode: K7F2' : 'Move locker 12\nto: Binh'); form.position.set(...P1); form.visible = true; await k.wait(300); k.note(mode === 'code' ? 'The wristband goes along, and the code is already on the slip.' : 'The slip comes from the company\'s page, so the wristband goes.'); await attach(); await k.wait(300); await fly(good, form, 1, 950); await k.wait(350);
      form.visible = copy.visible = withBand = false; k.stat('ans', 'Done as asked', 'good'); owner('Binh', C.mint, 'good'); k.puff([3.75, .9, -.5], { color: C.mint, n: 12 });
      k.note(mode === 'none' ? 'Works fine. But the desk can\'t tell this slip from the strange page\'s.' : 'An can still move it as usual by pressing it directly.', mode === 'none' ? '' : 'good');
    });
    const setMode = m => { mode = m; rule.set(m === 'code' ? 'Checks band\nand code' : 'Checks band', C.mint, '#ffffff'); k.run(async () => reset()); };
    k.tap(btn, gift); k.tap(ad, gift); k.tap(send, own); setMode('none');

    return {
      fit: { center: [-.05, 1.35, .1], box: [8.7, 3, 3.8], az: .08, pol: 1.12, tall: { box: [8.2, 2.9, 3.6], az: .02, pol: 1.08 } },
      stats: [['own', 'Locker 12 owner'], ['band', 'Wristband'], ['ans', 'Desk']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'Unprotected'], ['site', 'Band stays put'], ['code', 'Code on slip']], value: 'none' },
        { type: 'btn', id: 'gift', label: 'Claim gift', main: true },
        { type: 'btn', id: 'own', label: 'An moves it' },
      ],
      hello: 'An is logged in and opens a strange page by chance. Press “Claim gift” for An.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ none: 'The wristband goes on every slip, whoever asks.', site: 'SameSite: others ask and the wristband stays put. Claim again and see.', code: 'The desk also wants the code on its own slip. Claim again and see.' }[v]); } if (id === 'gift') gift(); if (id === 'own') own(); },
      tick(dt, t) { if (hint.on === (form.visible || res.visible)) hint.show(!hint.on); wheel.rotation.z -= dt * .25; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .025; },
    };
  },
};
