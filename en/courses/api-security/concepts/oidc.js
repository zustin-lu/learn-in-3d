export default {
  real: 'A letter from the post office',
  map: [['The post office the whole street knows', 'Identity provider (IdP)'], ['A letter with a seal', 'ID token (a signed JWT)'], ['“To: Little Lockers”, still in date', 'aud and exp'], ['A one-off number for this visit', 'nonce, so old letters can\'t be reused']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Three shops keep three password books, and losing one hurts. Now the post office looks at your face and writes a sealed letter saying which shop it\'s for and until when. The shop just reads it, no password to keep.',
  kid: ['Why does the shop trust the letter and not ask for a password?',
    ['Only the post office has that seal, and the letter names this shop and is in date.', '“Oh, like a teacher signing my school report book!”'],
    ['The identity provider signed the ID token, the aud is right and it\'s not past exp.', '“Who\'s Aidy Token?” Correct, but Na only needs the seal and the shop name on the letter.'],
    ['Whoever holds the letter must be a good person, so the shop needn\'t look closely.', '“What if a thief finds it?” The shop still checks the seal, shop name, date and visit number.']],
  gaps: [
    ['What if I hand over a letter written for another shop?', 'The seal is real but the shop name is wrong, so it\'s refused. Skip the name and anyone at that other shop who has your letter could pose as you.', 'Pick “Intro letter”, then press “Use another letter”.'],
    ['What if the post office is closed?', 'Then nobody new gets into any shop. People already inside stay in. So pick a post office that rarely closes.'],
    ['When Binh leaves the job, must every shop be told?', 'No. Lock the name at the post office and no new letters go out. A shop that already let Binh in waits for time to run out or for word to arrive.', 'Press “Binh quits” in both modes.'],
  ],
  when: ['Staff use many apps and need one place to lock them out', 'Company customers insist on signing in with their own accounts', 'A new app that doesn\'t want to keep passwords and second locks'],
  cost: ['If the provider is down or locks the wrong one, nobody can sign in', 'Check signature, iss, aud, exp and nonce. Miss one and there\'s a hole', 'Locking in one place doesn\'t end sessions already open in each app'],
  numbers: [['ID token lifetime, usually', '~1 hour'], ['Identify a person by', 'iss + sub'], ['Clock skew allowed, usually', '1 to 5 minutes']],
  say: 'I use OIDC, the authorization code flow with PKCE, so the IdP handles passwords and MFA. The app checks signature, iss, aud, exp and nonce, then issues its own session and identifies people by iss + sub. The cost is relying on the IdP, and locking there doesn\'t end open sessions, so I need short sessions or back-channel logout.',
  deep: [
    ['Why not identify users by email?', 'Emails can change, and an old address can be given to someone else. The iss + sub pair stays fixed. Auto-merging accounts by email is risky too: if the IdP hasn\'t verified it, a stranger can claim your address and get in. Check email_verified and make the old owner log in before merging.'],
    ['How is an ID token different from an access token?', 'An ID token is written for the app, to say who just logged in, so its aud is the app\'s client_id. An access token is written for the API, to be used in calls. Calling an API with an ID token is wrong: the API isn\'t the recipient, and it says nothing about what the person allowed.'],
    ['The employee is locked at the IdP, so why can they still get in?', 'Because the app issued its own session at an earlier login, lasting as long as the app decides. Fix it with short sessions that go back to the IdP, back-channel logout, or SCIM to lock the app account too. A JWT access token also keeps working until it expires.'],
  ],
  quiz: [
    { q: 'Little Lockers gets an ID token: signed by Google, in date, but the aud is another app\'s ID. What do you do?', a: ['Accept, the signature is really Google\'s', 'Refuse, the letter was for another app', 'Accept, then ask that app to fix its aud'], ok: 1, why: 'The signature only says Google wrote the letter. Accept another app\'s letter and its owner could use their customers\' tokens to log in at yours. The other app did nothing wrong: for them that aud is correct.' },
    { q: 'A customer changed email at Google. Next login, their account is empty. What\'s wrong?', a: ['The app looks up by email, not by sub', 'Google gave a new sub after the change', 'The ID token expired, so a new user was made'], ok: 0, why: 'sub stays the same when the email changes. The app searched by email, missed the old user and thought it was a new one. An expired token should be rejected, not create an account.' },
    { q: 'The company locked Binh at the IdP at 9:00. At 9:20 Binh is still using the app. Why?', a: ['The IdP needs a day to finish locking', 'The old letter\'s signature is still valid', 'The app\'s own session hasn\'t expired'], ok: 2, why: 'After login the app uses its own session and doesn\'t ask the IdP again. Locking at the IdP blocks new logins at once. The letter is read only once, at login, so its signature isn\'t the reason.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = [-1.3, 1.45, 4.2], SN = ['Little Lockers', 'Laundry', 'Canteen'], PX = -4.25, Z = -1.05, FR = 1.35;
    k.platform(11.6, 4.5, '#f0e2cb', Y); k.build([[G.box(11.2, .03, 1.1, .01), '#e2cfae', 0, Y + .01, FR]]);
    // Ba tiệm: cùng khung nhà, khác món đồ trên mái
    const house = (c, top) => k.build([[G.box(2.3, 1.75, 1.3, .06), C.white, 0, .88, 0], [G.box(2.5, .16, 1.6, .05), c, 0, 1.8, .05], [G.box(1.05, .55, .5, .05), C.wood, -.52, .28, .82], [G.box(1.12, .07, .58, .02), C.woodDark, -.52, .58, .82], [G.box(.98, 1.5, .06, .03), c, .56, .78, .64], ...[0, 1, 2, 3, 4, 5, 6].map(i => [G.box(.33, .05, .5, .02), i % 2 ? '#ffffff' : c, -1 + i * .333, 1.62, .88, { rx: .42 }]), ...top]);
    const shops = [
      house(C.mint, [[G.box(1.3, .86, .5, .05), C.blue, 0, 2.3, 0], ...[0, 1, 2, 3, 4, 5].map(i => [G.box(.36, .34, .06, .02), i === 1 ? C.yellow : C.white, -.41 + (i % 3) * .41, i < 3 ? 2.5 : 2.11, .26])]),
      house(C.sky, [[G.box(.95, .95, .6, .08), C.white, 0, 2.34, 0], [G.torus(.28, .06), C.steel, 0, 2.28, .31], [G.cyl(.26, .26, .04), C.blue, 0, 2.28, .3, { rx: Math.PI / 2 }], [G.box(.7, .1, .03, .01), C.gray, 0, 2.7, .31]]),
      house(C.orange, [[G.lathe([[0, 0], [.26, 0], [.3, .08], [.58, .46], [.52, .46], [.26, .14], [0, .14]]), C.white, 0, 1.88, 0], [G.cyl(.5, .5, .05), C.yellow, 0, 2.27, 0], [G.torus(.26, .05), C.paper, .05, 2.32, .05, { rx: Math.PI / 2 }], [G.cyl(.028, .028, 1.1, 8), C.woodDark, .2, 2.6, 0, { rz: -.7 }], [G.cyl(.028, .028, 1.1, 8), C.woodDark, .3, 2.55, .1, { rz: -.82 }]])];
    shops.forEach((s, i) => s.position.set(SX[i], Y, Z));
    // Bưu điện: mái tím, đồng hồ, khe bỏ thư
    const post = k.build([[G.box(2.3, 2, 1.4, .06), C.white, 0, 1, 0], [G.roof(2.7, .75, 1.8), C.purple, 0, 2.38, 0], [G.cyl(.25, .25, .08), C.yellow, 0, 1.62, .7, { rx: Math.PI / 2 }], [G.cyl(.2, .2, .1), C.paper, 0, 1.62, .7, { rx: Math.PI / 2 }], [G.box(.035, .16, .03, .01), C.dark, 0, 1.68, .76], [G.box(.12, .035, .03, .01), C.dark, .05, 1.61, .76], [G.box(1.5, .62, .5, .05), C.purple, 0, .31, .92], [G.box(1.6, .08, .6, .02), C.paper, 0, .65, .92], [G.box(1.4, .68, .06, .03), C.navy, 0, .98, .69], [G.box(.12, 1.95, .12, .03), C.purple, -.98, 1, .74], [G.box(.12, 1.95, .12, .03), C.purple, .98, 1, .74]]); post.position.set(PX, Y, Z);
    const clerk = k.person(C.purple, { hat: 'cap', hatColor: C.navy }); clerk.scale.setScalar(.8); clerk.position.set(PX + .1, Y + .3, Z + .8);
    // Cửa sáng theo người vào, sổ mật khẩu, chìa, thư
    const doors = k.many(G.box(.82, 1.32, .05, .03), 3, { glow: true }), books = k.many([[G.box(.5, .62, .16, .03), C.orange, 0, .31, 0], [G.box(.44, .56, .02, .01), '#fff6df', 0, .31, .085], [G.torus(.075, .024), C.woodDark, 0, .42, .1], [G.box(.04, .2, .02, .006), C.woodDark, 0, .25, .1]], 3);
    const keys = k.many([[G.torus(.14, .05), C.yellow, 0, .2, 0], [G.box(.075, .36, .07, .02), C.yellow, 0, -.1, 0], [G.box(.14, .06, .06, .01), C.yellow, .07, -.24, 0], [G.box(.1, .06, .06, .01), C.yellow, .06, -.13, 0]], 5);
    const mail = k.many([[G.box(.56, .4, .05, .02), '#fff6df', 0, .2, 0], [G.cyl(.09, .09, .05, 16), C.purple, 0, .2, .03, { rx: Math.PI / 2 }]], 3);
    const letter = k.sign('', 2.5, 2.15, { bg: '#fffaf0' }), seal = k.build([[G.cyl(.2, .2, .06, 20), C.purple, 0, 0, 0, { rx: Math.PI / 2 }], [G.torus(.13, .025), '#cdc2e6', 0, 0, .04]]); letter.add(seal); seal.position.set(1.08, -.9, .03);
    const lock = k.build([[G.box(.8, .66, .26, .08), C.yellow, 0, .33, 0], [G.torus(.25, .07, Math.PI), C.steel, 0, .64, 0, { f: 'metal' }], [G.cyl(.08, .08, .05, 16), C.dark, 0, .36, .13, { rx: Math.PI / 2 }]]); lock.position.set(PX, Y + .75, Z + 1.15);
    const binh = k.person(C.yellow, { hair: '#4b2f2a' }), thief = k.person(C.dark, { hat: 'cap', hatColor: '#23211f' });
    const nb = k.label(binh, 'Binh', { y: 1.2, tone: 'yel' }), nt = k.label(thief, 'Thief', { y: 1.2, tone: 'hot' });

    let mode = 'own', into = 0, bad = 0;
    const OFF = '#7d6a55', bookAt = i => [SX[i] - .52, Y + .62, Z + .82];
    SN.forEach((n, i) => k.explain(shops[i], n, () => mode === 'own' ? 'keeps its own password book. Leak the book and the customers are exposed.' : 'keeps no passwords. It just reads the letter: seal, shop name, date, number.', { y: 3.05 }));
    const pl = k.explain(post, 'Post office', () => mode === 'own' ? 'nobody uses it yet. Every shop keeps passwords itself.' : 'the only place that checks faces. It writes a separate letter for each shop.', { y: 3.05 });
    const stats = () => { k.stat('keep', mode === 'own' ? 3 : 1, mode === 'own' ? 'bad' : 'good'); k.stat('in', into); k.stat('bad', bad, bad ? 'bad' : ''); };
    const lamp = (i, c) => doors.set(i, SX[i] + .56, Y + .78, Z + .69).color(i, c);
    const stand = (o, x) => { o.position.set(x, Y, FR); o.rotation.y = .3; };
    const walk = async (o, x, ms = 650) => { o.rotation.y = x > o.position.x ? 1.35 : -1.35; await k.move(o, { x }, ms); o.rotation.y = .3; };
    const toss = (m, i, a, b, ms = 450) => k.tween(ms, t => m.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .6, a[2] + (b[2] - a[2]) * t));
    const hand = o => [o.position.x + .3, Y + 1, FR + .15];
    const show = (o, l, b) => { o.visible = b; l.show(b); };
    const reset = () => {
      into = bad = 0; for (let i = 0; i < 3; i++) { lamp(i, OFF); mode === 'own' ? books.set(i, ...bookAt(i)).color(i, '#ffffff') : books.hide(i); mail.hide(i); }
      for (let i = 0; i < 5; i++) keys.hide(i); letter.visible = lock.visible = false; stand(binh, -2.75); nb.text('Binh'); show(binh, nb, true); show(thief, nt, false); stats();
    };
    const enter = (i, c = C.mint) => { lamp(i, c); if (c === C.red) bad++; else into++; stats(); };
    // Phóng to lá thư ra trước tiệm rồi soát từng dòng; dòng sai thì dừng
    const inspect = async (to, no) => {
      const L = ['Post seal', 'To: ' + to, 'Until: 9:10', 'Number: ' + (no ? 12 : 47)], n = L.length, draw = (d, x) => letter.set(L.map((s, i) => (i < d ? '✓ ' : i === d && x ? '✗ ' : '') + s).join('\n'), x ? '#f6d5cc' : '#fffaf0');
      draw(0); letter.visible = true; letter.position.set(SX[0], 1.1, FR); letter.scale.setScalar(.2); await k.move(letter, { x: SX[0] + .1, y: 1.62, z: 1.5, s: 1 }, 380, k.ease.back);
      for (let i = 0; i < n; i++) { await k.wait(300); if (i === 1 && no) { draw(1, true); await k.shake(letter, 450, .09); return; } draw(i + 1); }
      await k.wait(350); await k.move(letter, { y: 1, z: 0, s: .2 }, 260); letter.visible = false;
    };
    const visit = () => k.run(async () => {
      reset();
      if (mode === 'own') {
        k.note('Three shops ask for three passwords. Binh is lazy and uses one for all.');
        for (let i = 0; i < 3; i++) { await walk(binh, SX[i] - .1, i ? 620 : 450); const b = bookAt(i); await toss(keys, i, hand(binh), [b[0] + .42, b[1] + .3, b[2] + .1], 380); enter(i); }
        await k.wait(350); show(binh, nb, false); books.color(1, C.red); stand(thief, SX[1] - .5); show(thief, nt, true); k.puff([SX[1] - .5, 1.1, 0], { color: C.red, n: 10 }); k.note('The laundry leaks its book. The thief picks up Binh\'s password.', 'bad'); enter(1, C.red);
        await toss(keys, 3, [SX[1] - .1, Y + .9, 0], hand(thief), 600); await k.wait(500);
        for (const i of [0, 2]) { const d = SX[i] - thief.position.x; keys.set(3, 0, 0, 0, 0); await walk(thief, SX[i], Math.abs(d) * 170); enter(i, C.red); await k.wait(250); }
        k.note('One shop leaks and all three are lost, because they share a password.', 'bad'); return;
      }
      k.note('Little Lockers hands out number 47 and sends Binh to the post office.'); await walk(binh, SX[0] - .2, 420); nb.text('Binh, no. 47'); await k.wait(450); await walk(binh, PX + 1, 650);
      k.note('The post office asks the password, checks the face and writes to Little Lockers.'); await toss(keys, 0, hand(binh), [PX - .45, Y + .98, Z + .95]); clerk.rotation.y = .5; await k.wait(500); await toss(mail, 0, [PX + .1, Y + .8, Z + .95], hand(binh), 350); mail.hide(0); nb.text('Binh');
      await walk(binh, SX[0] - 1.8, 520); k.note('Little Lockers checks four lines and lets Binh in only if all match.'); await inspect('Little Lockers'); mail.set(0, ...bookAt(0)); enter(0);
      k.note('The other two shops: the post office knows Binh already and writes right away.'); await Promise.all([1, 2].map(i => toss(mail, i, [PX + .1, Y + .9, Z + 1], bookAt(i), 700 + i * 120).then(() => enter(i))));
      await k.wait(700); k.note('One password, kept in one place. The shops have nothing to leak.', 'good');
    });
    const wrong = () => k.run(async () => {
      reset(); if (mode === 'own') return k.note('There\'s no letter yet. Pick “Intro letter” first.');
      show(binh, nb, false); mail.set(1, ...bookAt(1)); stand(thief, SX[1] + .4); show(thief, nt, true); k.note('Binh once gave the laundry a letter. A thief takes it.'); await k.wait(500);
      await toss(mail, 1, bookAt(1), hand(thief), 450); await k.wait(300); mail.hide(1); k.note('They carry it to Little Lockers and claim to be Binh.'); await walk(thief, SX[0] + 2.3, 600);
      await inspect('Laundry', true); k.note('The seal is real, but it\'s for the laundry. Little Lockers refuses.', 'good');
    });
    const quit = () => k.run(async () => {
      reset(); show(binh, nb, true);
      if (mode === 'own') {
        k.note('Binh quits. Now each shop has to delete the name.'); for (const i of [0, 1]) { await k.wait(550); books.hide(i); k.puff(bookAt(i), { n: 6 }); }
        await k.wait(500); await walk(binh, SX[2], 1300); enter(2, C.red); k.note('The canteen was forgotten. Binh can still get in after leaving.', 'bad'); return;
      }
      stand(binh, SX[0] - .6); enter(0); k.note('Lock Binh\'s name at the post office. One place and done.'); lock.visible = true; k.pop(lock); await k.wait(900);
      await walk(binh, PX + 1.3, 600); k.note('The post office writes no more letters. No way into new shops.', 'good'); await k.shake(lock, 500, .07); await k.wait(900);
      await walk(binh, SX[0] - .1, 650); lamp(0, C.yellow); k.note('But Little Lockers let Binh in earlier, so that door stays open until time runs out.'); await k.wait(1900);
      lamp(0, OFF); into = 0; stats(); k.note('That door shuts only when time runs out, or the post office sends word.', 'good');
    });
    const setup = () => { const g = mode === 'own' ? 'ghost' : null; k.state(post, g); clerk.visible = !g; pl.text(g ? 'Not asked yet' : 'Post office'); k.run(async () => reset()); };
    setup();

    return {
      fit: { center: [0, 1.45, 0], box: [11, 3.5, 3.6], az: 0, pol: 1.14, tall: { box: [11, 3.4, 2.6], az: 0, pol: 1.12 } },
      stats: [['keep', 'Password keepers'], ['in', 'Shops entered'], ['bad', 'Break-ins']],
      controls: [
        { type: 'seg', id: 'mode', options: [['own', 'Own books'], ['post', 'Intro letter']], value: 'own' },
        { type: 'btn', id: 'visit', label: 'Visit three shops', main: true },
        { type: 'btn', id: 'wrong', label: 'Use another letter' },
        { type: 'btn', id: 'quit', label: 'Binh quits' },
      ],
      hello: 'Each shop has its own password book. Press “Visit three shops”.',
      on(id, v) {
        if (id === 'mode') { mode = v; setup(); k.note(v === 'post' ? 'Now only the post office keeps passwords. Visit all three again.' : 'Every shop keeps its own passwords. Visit all three and see.'); }
        if (id === 'visit') visit(); if (id === 'wrong') wrong(); if (id === 'quit') quit();
      },
      tick(dt, t) { binh.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
