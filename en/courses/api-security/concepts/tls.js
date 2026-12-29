export default {
  real: 'Mail through a stranger\'s stop',
  map: [['The road past a stranger\'s wifi spot', 'Network between client and server'], ['Sealed, locked envelope', 'Encryption with a session key (AES-GCM…)'], ['The receiver\'s papers', 'Certificate'], ['The issuer\'s stamp', 'CA signature']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You send Grandma a letter, and it passes through a stranger\'s house. On a postcard, they can read it all and even change it. So you check the papers to be sure it\'s Grandma, then put the letter in a locked box. Only she can open it.',
  kid: ['If it\'s locked tight, why check the papers too?',
    ['Because if you give the box to someone posing as Grandma, they can open it. No lock helps then.', '“Like the wolf pretending to be Grandma!”'],
    ['Because you must verify the certificate to authenticate the server and stop eavesdroppers midway.', '“Sir Tiffy who?” Correct, but Na only remembers the fake Grandma. Tell that story.'],
    ['Because once you check the papers, the box gets stronger and strangers can\'t pry it open.', '“Can paper make a box harder?” No. The papers only tell you who you\'re handing the box to.']],
  gaps: [
    ['What if the stranger just keeps the box?', 'They have no key, so they only know who it\'s for. If it never arrives, you send it again.', 'Pick “Sealed envelope”, then press “Send letter”.'],
    ['What if the stranger draws fake papers?', 'Real papers carry a stamp from an office everyone trusts. Homemade ones lack it, so it shows at once.', 'Pick “Sealed envelope”, then press “Fake company”.'],
    ['Once it reaches Grandma\'s house, is it still secret?', 'No. Once she opens it, anyone in her house can read it. The box only protects it on the road.'],
  ],
  when: ['Every API and website, even read-only pages', 'Services calling each other, and database connections', 'Webhooks, phone apps, devices built into lockers'],
  cost: ['A new connection costs 1 extra round trip (TLS 1.3)', 'Certificates expire, and if you forget to renew, every app dies', 'It only protects data in transit, not leaks at either end'],
  numbers: [['TLS 1.3 handshake', '1 round trip'], ['Public certificates from March 15, 2026', '≤ 200 days'], ['From March 15, 2027, then March 15, 2029', '≤ 100, then 47 days']],
  say: 'TLS does three jobs in transit: outsiders can\'t read, changes show, and the certificate proves it\'s the right server. I use TLS 1.3, enable HSTS and renew certificates automatically. It doesn\'t protect data at either end, so I still check permissions and encrypt storage. The cost: one extra round trip on new connections.',
  deep: [
    ['With HTTPS, what can a man in the middle still learn?', 'The IP address, call times, packet sizes and usually the domain name, which leaks through DNS and SNI (hiding it takes both encrypted DNS and ECH). Not the path, headers or body. But URLs still end up in your own logs, so never put tokens in them.'],
    ['The test environment has certificate errors, so someone turns off certificate checks. What\'s the harm?', 'The connection is still encrypted but you don\'t know who you\'re talking to, so a man in the middle can present a homemade certificate and read and change everything. The worst risk is that code reaching production. The right fix: add your internal CA to the test environment\'s trust list.'],
    ['TLS ends at the load balancer, with plain HTTP behind it. Is that OK?', 'It depends how much you trust the internal network. It makes logs easier to inspect and saves machine work, but one hijacked machine inside can hear everything. With sensitive data or many teams sharing the network, encrypt all the way to the service, or use mTLS.'],
  ],
  quiz: [
    { q: 'A customer uses the app on cafe wifi run by a stranger. The app uses HTTPS and checks certificates properly. What can the stranger do?', a: ['Read the locker code in the content', 'Cut the network so the app can\'t call', 'Change the wallet number unnoticed'], ok: 1, why: 'TLS can\'t stop someone blocking or cutting the network. Reading the content needs the session key, which they don\'t have. Flip one bit and the receiver notices and drops the connection.' },
    { q: 'At 7 a.m., every customer\'s app says it can\'t connect. The server is running and nobody touched anything overnight. What do you check first?', a: ['Whether the certificate just expired', 'Whether someone edited the price list', 'Whether the database password changed'], ok: 0, why: 'With an expired certificate the app refuses to connect even though the server is fine, and it expires on its own without anyone touching it. With a wrong price or database password, the app still connects and just gets errors.' },
    { q: 'A thief gets a copy of the database. The API has always run over HTTPS. What does that protect?', a: ['The data in the copy stays encrypted', 'The thief needs a certificate to open it', 'Nothing, HTTPS only covers data in transit'], ok: 2, why: 'TLS is opened as soon as data reaches the server, so it lands in the database bare. To protect it, encrypt the database and keep the key elsewhere. A certificate only proves who the server is.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, RZ = 1.05, X0 = -3.45, XM = -.55, X1 = 3.75;
    k.platform(11.7, 4.4, '#dbe4d0', Y);
    // Đường từ nhà An, ngang trạm wifi, tới hãng
    const road = [[G.box(11.5, .04, 1.1, .02), '#b3b8ae', 0, Y + .01, RZ]]; for (let i = 0; i < 12; i++) road.push([G.box(.5, .02, .07, .01), '#f3efe4', -5.3 + i * .96, Y + .035, RZ]); k.build(road);
    for (const [x, z, s] of [[-2.55, -1.5, 1.15], [2.5, -1.6, 1], [-5.4, -1.6, .85]]) k.tree(s).position.set(x, Y, z);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-5.2, Y, .1); an.rotation.y = .8; an.scale.setScalar(1.12);
    // Trạm wifi quán cà phê và người lạ đứng quầy
    const cafe = [[G.box(3.5, 2.1, .14, .04), '#e9dcc4', 0, 1.05, -.75], [G.box(3.3, .82, .55, .06), C.wood, 0, .41, .15], [G.box(3.5, .09, .72, .03), C.woodDark, 0, .86, .15], [G.box(3.3, 1.24, .12, .05), C.dark, 0, 3.02, -.45], [G.cyl(.04, .04, .7, 8), C.steel, 1.9, 2.5, -.6], [G.sph(.075, 10), C.dark, 1.9, 2.95, -.6]];
    for (let i = 0; i < 9; i++) cafe.push([G.box(.39, .06, 1, .02), i % 2 ? '#f3efe4' : C.orange, -1.56 + i * .39, 2.2, -.2, { rx: .3 }]);
    for (const r of [.24, .42, .6]) cafe.push([G.torus(r, .04, Math.PI / 2), C.dark, 1.9, 2.95, -.6, { rz: Math.PI / 4 }]);
    const shop = k.build(cafe); shop.position.set(.1, Y, -.75);
    const board = k.sign('', 3.15, 1.12, { bg: 'none', fg: '#fff' }); shop.add(board); board.position.set(0, 3.02, -.38);
    const spy = k.person('#5d5a6b', { hat: 'cap', hatColor: C.dark, hair: C.dark }); spy.position.set(1.05, Y + .3, -1.1); spy.rotation.y = -.35;
    const lens = k.build([[G.torus(.34, .055), C.dark, 0, 0, 0], [G.cyl(.32, .32, .03), '#ffffff', 0, 0, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.05, .06, .5, 10), C.woodDark, .4, -.4, 0, { rz: .78 }]]);
    // Hãng Tủ Nhỏ
    const hq = [[G.box(2.5, 2.15, 1.3, .06), C.white, 0, 1.08, 0], [G.box(2.7, .16, 1.5, .05), C.mint, 0, 2.2, 0], [G.box(2.1, .62, .12, .05), C.mint, 0, 2.6, .5]];
    for (let i = 0; i < 6; i++) hq.push([G.box(.68, .84, .07, .03), i === 4 ? C.yellow : '#a9cdbb', (i % 3 - 1) * .76, .56 + (i / 3 | 0) * .92, .67], [G.sph(.04, 8), C.navy, (i % 3 - 1) * .76 + .24, .56 + (i / 3 | 0) * .92, .72]);
    const home = k.build(hq); home.position.set(4.5, Y, -.9); home.rotation.y = -.12;
    const sg = k.sign('Little Lockers', 1.9, .52, { bg: 'none', fg: '#ffffff' }); home.add(sg); sg.position.set(0, 2.6, .57);
    // Người đưa tin đội tấm thư trên đầu
    const man = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }), cargo = k.group();
    const card = k.sign('', 1.95, 1.08, { bg: '#fff6df', fg: C.navy }), env = k.build([[G.box(2.05, 1.2, .1, .05), '#efdcae', 0, 0, 0], [G.box(1.2, .035, .02, .01), C.woodDark, -.5, .27, .06, { rz: -.53 }], [G.box(1.2, .035, .02, .01), C.woodDark, .5, .27, .06, { rz: .53 }], [G.box(.42, .34, .16, .05), C.yellow, 0, -.02, .1], [G.torus(.13, .04, Math.PI), C.steel, 0, .14, .1, { f: 'metal' }], [G.cyl(.045, .045, .05, 12), C.dark, 0, -.02, .18, { rx: Math.PI / 2 }]]);
    const to = k.sign('To: Little Lockers', 1.95, .4, { bg: 'none', fg: C.navy }); env.add(to); to.position.set(0, -.39, .065); cargo.add(card, env);
    // Giấy tờ của người nhận: bản thật có con dấu
    const id = k.build([[G.box(1.75, 1, .07, .05), C.white, 0, 0, 0], [G.box(1.75, .14, .08, .03), C.blue, 0, .43, .002]]), idt = k.sign('', 1.2, .74, { bg: 'none', fg: C.navy }), seal = k.build([[G.cyl(.23, .23, .06, 14), C.mint, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.15, .15, .07, 20), '#f3efe4', 0, 0, 0, { rx: Math.PI / 2 }], [G.box(.1, .3, .02, .01), C.mint, -.08, -.28, -.01, { rz: -.2 }], [G.box(.1, .3, .02, .01), C.mint, .08, -.28, -.01, { rz: .2 }]]);
    id.add(idt, seal); idt.position.set(-.24, -.06, .045); seal.position.set(.57, .02, .06);

    let mode = 'open', step = 0;
    const cl = k.explain(cargo, 'Postcard', () => mode === 'open' ? 'the words are in plain view. Anyone who handles it can read and change them.' : 'unreadable without the key. Change it on the way and the receiver notices and throws it out.', { y: .66 });
    k.explain(shop, 'Stranger\'s wifi', 'if a customer uses this wifi, every letter passes through its owner.', { y: 3.9 });
    k.explain(home, 'Little Lockers (server)', () => mode === 'open' ? 'does what it receives, with no idea the letter was changed.' : 'shows its officially stamped papers first, then takes the letter.', { y: 3 });
    k.explain(an, 'An', 'just returned a locker. Sends code 4821 and asks for the deposit back.', { y: 1.25 });
    k.tap(id, () => k.note('Papers (certificate): the domain name and the issuer\'s signature. Without them it\'s a fake.'));
    const at = x => { man.position.x = cargo.position.x = x; };
    const walk = async (x, ms) => { const a = man.position.x; man.rotation.y = Math.PI / 2; step = 1; await k.tween(ms, t => at(a + (x - a) * t)); step = 0; man.rotation.y = .3; };
    const note = (t, bad) => board.set(t, 'none', bad ? '#ffb7a6' : '#f3efe4');
    const letter = (who, bad) => card.set('Code 4821\nPay to ' + who, bad ? C.red : '#fff6df', bad ? '#ffffff' : C.navy);
    const stat = (r, rt, g, gt) => { k.stat('read', r, rt); k.stat('got', g, gt); };
    const look = async () => { await k.move(lens, { x: XM + .35, y: Y + 2.1, z: RZ + .25 }, 450); await k.move(lens, { x: XM - .45 }, 500); k.move(lens, SPOT, 500); };
    const SPOT = { x: 1.85, y: Y + 1.3, z: -.45 };
    const reset = () => { step = 0; man.position.set(X0, Y, RZ); man.rotation.y = .3; cargo.position.set(X0, Y + 1.78, RZ); cargo.scale.setScalar(1); letter('An'); card.visible = true; env.visible = id.visible = false; lens.position.copy(SPOT); note('Free wifi'); cl.text(mode === 'open' ? 'Postcard' : 'Letter').show(true); stat('nothing yet', '', 'none yet', ''); };
    const showId = async (from, real) => {
      id.visible = true; seal.visible = real; idt.set('Papers of\nLittle Lockers', 'none', C.navy); idt.position.x = real ? -.24 : 0; id.position.set(...from); id.scale.setScalar(.4); cl.show(false);
      k.move(id, { s: 1.12 }, 500); await k.hop(id, { x: X0, y: Y + 3.06, z: RZ }, .7, 1000); await k.wait(500);
    };
    const seals = async () => { env.visible = true; card.visible = false; cl.text('Sealed envelope').show(true); env.scale.setScalar(.7); await k.move(env, { s: 1 }, 380, k.ease.back); };
    const send = () => k.run(async () => {
      reset(); await k.wait(200);
      if (mode === 'seal') {
        k.note('Not sending yet. The app asks to see the company\'s papers first.'); await showId([4.4, Y + 2.7, .3], true);
        k.note('The name is Little Lockers, with the issuer\'s stamp. Lock the letter and send.', 'good'); k.puff([X0, Y + 3.3, RZ - .5], { color: C.mint, n: 12 }); await k.wait(650); await seals(); id.visible = false; await k.wait(300);
      } else { k.note('An returns the locker and mails a postcard: code 4821, refund my wallet.'); await k.wait(700); }
      await walk(XM, 1200); await look();
      if (mode === 'seal') {
        note('To: Little Lockers\nrest: ???'); stat('company name', 'good', 'none yet', ''); k.note('The stranger only sees who it\'s for. No key, no luck.', 'good'); await k.shake(cargo, 900, .07);
        await walk(X1, 1250); env.visible = false; card.visible = true; cl.show(false); k.puff([X1, Y + 2.1, RZ - .4], { color: C.mint, n: 14 }); stat('company name', 'good', 'intact', 'good'); k.note('Opened only on arrival: nobody read it or changed it.', 'good'); return;
      }
      note('Copied:\ncode 4821', true); stat('code 4821', 'bad', 'none yet', ''); k.note('At the stranger\'s stop, someone read An\'s locker code.', 'bad'); await k.wait(1100);
      letter('stranger', true); k.puff([XM, Y + 2.1, RZ - .4], { color: C.red, n: 14 }); k.note('Then they changed it: “An\'s wallet” became “stranger\'s wallet”.', 'bad'); await k.shake(cargo, 700, .05);
      await walk(X1, 1300); cl.show(false); stat('code 4821', 'bad', 'tampered', 'bad'); k.note('The company has no idea and refunds into the stranger\'s wallet.', 'bad');
    });
    const fake = () => k.run(async () => {
      reset(); note('Little Lockers here!', true); k.puff([.1, Y + 3, -.9], { color: C.steel, n: 10 }); k.note('A stranger\'s stop hangs a “Little Lockers here!” sign to catch letters.'); await k.wait(1100);
      if (mode === 'open') {
        await walk(XM, 1200); await k.wait(200); cl.show(false); k.hop(cargo, { x: XM - .1, y: Y + 1.62, z: -.2 }, .3, 500); await k.wait(550); note('Got it:\ncode 4821', true); stat('code 4821', 'bad', 'letter lost', 'bad');
        k.note('A postcard checks no papers. An gives the fake stop the code without knowing.', 'bad'); return;
      }
      k.note('The app asks for papers. The fake stop shows a homemade sheet.'); await showId([.1, Y + 2.6, 0], false);
      idt.set('No\nstamp!', C.red, '#ffffff'); k.puff([X0, Y + 3.3, RZ - .5], { color: C.red, n: 12 }); k.shake(id, 600, .06); stat('nothing', 'good', 'not sent', '');
      k.note('No issuer\'s stamp on the papers: the app stops and sends nothing.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.72, 0], box: [11.5, 3.75, 4.2], az: .08, pol: 1.14, tall: { box: [11.4, 3.7, 3.6], az: .05, pol: 1.1 } },
      stats: [['read', 'Stranger learns'], ['got', 'Company gets']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Postcard'], ['seal', 'Sealed envelope']], value: 'open' },
        { type: 'btn', id: 'send', label: 'Send letter', main: true },
        { type: 'btn', id: 'fake', label: 'Fake company' },
      ],
      hello: 'An\'s letter has to pass a stranger\'s wifi. Press “Send letter” to see who can read it.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note(v === 'open' ? 'Postcard (HTTP): the words are exposed the whole way.' : 'HTTPS: check the receiver\'s papers, then lock the letter. Press “Send letter”.'); } if (id === 'send') send(); if (id === 'fake') fake(); },
      tick(dt, t) { man.children[0].position.y = step ? Math.abs(Math.sin(t * 11)) * .07 : 0; spy.children[0].position.y = Math.abs(Math.sin(t * 1.7)) * .025; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
