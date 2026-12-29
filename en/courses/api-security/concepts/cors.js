export default {
  real: 'The fussy mail carrier',
  map: [['Mail carrier', 'The customer\'s browser'], ['The page\'s name on the request slip', 'Header Origin'], ['The desk\'s list of known pages', 'Server allowlist, sent back in Allow-Origin'], ['Ask first before delivering an odd slip', 'Preflight (OPTIONS)']],
  plain: 'You ask the mail carrier to ask the locker keeper something. He brings the answer back, but first checks who asked. If the name is on the keeper\'s list, he hands it over. If it\'s a stranger, he keeps it and won\'t let them read.',
  kid: ['Why not turn strangers away at the start and save the trip?',
    ['Because he doesn\'t know yet if she knows them. She tells him once he gets there.', '“Oh, so the list is with her!”'],
    ['Because only the server says which origins are valid, in a header, so you must call first.', '“What\'s origin?” Correct, but too hard. Say: the list of friends is kept with her.'],
    ['Because he feels sorry for strangers, so he goes for them and lets them read it once too.', '“Then why hold the letter?” He still goes, but a stranger doesn\'t get to see the reply.']],
  gaps: [
    ['So if a stranger asks, does the slip still reach her?', 'An ordinary slip does. She does the job, then he holds the answer. So holding it doesn\'t stop harm.', 'Press “Both pages ask” and watch “Slips reaching server”.'],
    ['Which slips must he ask about first?', 'Unusual ones, like asking to delete things. Until she nods, the slip stays home and goes nowhere.', 'Press “Delete slip”.'],
    ['What if a stranger walks up to her on their own?', 'Then the mail carrier never knows. She has to check everyone\'s card herself before answering.', 'Press “Another machine calls”.'],
  ],
  when: ['A page on app. calls an API on api.: a different subdomain is a different origin', 'A partner\'s website calls your API straight from the browser', 'The page reports a CORS error while the server logs a 200'],
  cost: ['The known-pages list must be right per environment, or a missed page breaks', 'Unusual requests cost an extra preflight, so set Access-Control-Max-Age to let the browser remember', 'Only browsers obey it, so the API must still require login and check permissions'],
  numbers: [['An origin is made of', 'scheme + domain + port'], ['Chrome caches a preflight for', '2 hours at most'], ['* together with cookies', 'refused']],
  say: 'The browser won\'t let a page read another origin\'s data. CORS is how an API relaxes that: I check Origin against a list and on a match send back that exact origin with Vary: Origin. It doesn\'t stop simple requests or other servers calling in, so you still need login, authorization and CSRF protection.',
  deep: [
    ['Why is echoing every Origin worse than using *?', 'Browsers reject * with credentials, so * only opens what needs no login. Echoing the caller\'s origin with Allow-Credentials: true lets any page read a logged-in person\'s private data, as long as the cookie goes along. Compare the whole origin string, don\'t just check it “contains my name”, and don\'t allow null.'],
    ['Which requests get a preflight, and where does it usually break?', 'Ones a plain form can\'t send: PUT, PATCH, DELETE, custom headers like Authorization, or a Content-Type of application/json. A common break: the login guard returns 401 to OPTIONS, though the browser sends no cookie or Authorization at this step. Answer OPTIONS before the login guard.'],
    ['What breaks when an API that varies by Origin sits behind a CDN?', 'Without Vary: Origin the CDN may cache the answer meant for page A and serve it to page B, which gets blocked. It happens only sometimes, so it\'s very hard to find. Put Vary: Origin on every response from that address, even when the request has no Origin.'],
  ],
  quiz: [
    { q: 'The server logs 200 on every call, but the partner\'s website keeps getting CORS errors. What\'s happening?', a: ['The server rejects the partner\'s page', 'The browser is holding the response back', 'Their customers\' sessions have expired'], ok: 1, why: 'A simple request still arrives and gets done. The response doesn\'t name the partner\'s origin, so the browser doesn\'t give it to the page. A rejection or expired session would be logged as 403 or 401.' },
    { q: 'Someone reads private data from the API with a command-line tool. What do you do?', a: ['Tighten the origin list further', 'Turn CORS off so others can\'t call', 'Require login and check permissions'], ok: 2, why: 'Only browsers obey CORS. Command-line tools and other servers never look at the list, so tightening it or turning it off changes nothing. The guard has to be in the API.' },
    { q: 'Your page calls the API with a cookie. The API returns Allow-Origin * and the browser still blocks. How do you fix it?', a: ['Return the exact origin from the list', 'Echo back every origin that\'s sent', 'Switch the cookie to SameSite=Strict'], ok: 0, why: 'With a cookie, you must name the exact origin and add Allow-Credentials: true. Echoing every origin works too, but then any page can read the customer\'s things. SameSite decides if the cookie goes along and can\'t fix the *.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NAMES = ['Little Lockers', 'Strange page'], COL = [C.mint, C.purple], ROAD = .75;
    // Hai vùng: trong trình duyệt của An, và nhà của API. Con đường nối ở giữa
    k.build([[G.box(4.1, Y, 4.2, .06), '#dbe5e2', -2.05, Y / 2, 0], [G.box(2.7, Y, 4.2, .06), '#ecdcbc', 2.75, Y / 2, 0], [G.box(1.7, .06, 1.1, .02), '#b9bfb4', .7, .05, ROAD], ...[.25, .7, 1.15].map(x => [G.box(.3, .02, .07, .005), '#f3efe4', x, .09, ROAD])]);
    // Hai trang web đang mở
    const pages = [-3.05, -1.05].map((x, i) => {
      const f = k.build([[G.box(1.8, 1.6, .1, .06), C.dark, 0, 1.22, 0], [G.box(1.68, 1.12, .03, .02), '#fbf7ec', 0, 1.03, .05, { f: 'glow' }], [G.box(1.68, .34, .035, .02), COL[i], 0, 1.8, .05, { f: 'glow' }], ...[0, 1, 2].map(d => [G.sph(.035, 8), '#ffffff', -.76 + d * .1, 1.8, .075, { f: 'glow' }]), [G.box(.12, .5, .1, .02), C.steel, -.6, .24, -.02], [G.box(.12, .5, .1, .02), C.steel, .6, .24, -.02]]);
      const g = k.group(f), nm = k.sign(NAMES[i], 1.2, .34, { bg: 'none', fg: '#ffffff' }), scr = k.sign('', 1.5, .84, { bg: 'none' }); nm.position.set(.16, 1.8, .08); scr.position.set(0, 1.04, .08); g.add(nm, scr);
      g.position.set(x, Y, -1.05); return Object.assign(g, { scr });
    });
    // Chữ in trên sàn cho biết đang ở đâu, và thùng giữ thư
    [['An\'s browser', 2.3, -2.85], ['Lockers API', 1.4, 2.75]].forEach(([t, w, x]) => { const s = k.sign(t, w, .4, { bg: 'none', fg: C.steel }); s.rotation.x = -Math.PI / 2; s.position.set(x, Y + .012, 1.82); });
    const bin = k.build([[G.box(.95, .52, .62, .05), C.steel, 0, .27, 0], [G.box(.7, .05, .12, .02), C.dark, 0, .54, 0], [G.box(.99, .1, .66, .03), C.dark, 0, .06, 0]]); bin.position.set(-.6, Y, 1.55);
    // Người đưa thư, hai tay cầm hai lá thư
    const post = k.group(k.person(C.blue, { hat: 'cap', hatColor: '#4f7ca3', hair: '#5a3a2a' }), k.build([[G.box(.34, .3, .16, .05), C.woodDark, .24, .36, .14], [G.box(.05, .62, .05, .01), C.woodDark, .05, .55, .16, { rz: .75 }]]));
    const mail = [0, 1].map(() => { const s = k.sign('', 1.36, .74, { bg: C.white }); s.visible = false; return s; });
    const HAND = [[-.92, 1.15, .3], [.92, 1.15, .3]], walk = (x, ms) => { const a = post.position.x; post.rotation.y = x > a ? .7 : -.7; return k.tween(ms, t => { post.position.x = a + (x - a) * t; post.position.y = Y + Math.abs(Math.sin(t * Math.PI * 5)) * .05; hold(); }).then(() => { post.rotation.y = 0; }); };
    const inHand = [false, false], hold = () => { for (let i = 0; i < 2; i++) if (inHand[i]) mail[i].position.set(post.position.x + HAND[i][0], post.position.y + HAND[i][1], ROAD + HAND[i][2]); };
    const take = async (i, from) => { mail[i].visible = true; mail[i].position.set(...from); await k.hop(mail[i], { x: post.position.x + HAND[i][0], y: Y + HAND[i][1], z: ROAD + HAND[i][2] }, .3, 420); inHand[i] = true; };
    const pageAt = i => ({ x: pages[i].position.x, y: Y + 1.09, z: -.9 });
    // Nhà của API: quầy, máy chủ, bảng trang quen. Và một máy chủ của người khác, đứng ngoài trình duyệt
    const desk = k.build([[G.box(1.7, .8, .6, .06), C.white, 0, .4, 0], [G.box(1.85, .09, .74, .03), C.wood, 0, .84, 0], [G.box(1.45, .36, .03, .02), C.mint, 0, .42, .31]]); desk.position.set(2.95, Y, .5);
    const clerk = k.person(C.mint, { hair: '#2b2233' }); clerk.position.set(2.95, Y + .3, -.05);
    const board = k.build([[G.box(1.75, 1.15, .1, .05), C.wood, 0, 1.75, 0], [G.cyl(.05, .05, 1.9, 10), C.woodDark, -.7, .9, -.07], [G.cyl(.05, .05, 1.9, 10), C.woodDark, .7, .9, -.07]]); board.position.set(3.15, Y, -1.35);
    const list = k.sign('', 1.58, .98, { bg: C.paper }); board.add(list); list.position.set(0, 1.75, .07);
    const rack = k.server({ h: 1.5, w: .8 }); rack.position.set(1.85, Y, -1.35);
    const other = k.group(k.server({ h: 1.1, w: .8, color: C.orange })); other.position.set(.65, 0, -1.35);
    const wire = k.path([[.95, .9, -.85], [2.1, 1, -.1], [2.6, 1.25, .2]]), stop = 1.6;

    let mode = 'none', hit = 0;
    // Màn hẹp: vật nào có chữ sẵn trên thân thì bỏ nhãn cho thoáng, bấm vào vẫn giải thích
    const wide = innerWidth > 600;
    k.explain(pages[0], 'Your page', 'lives on app., the API on api. Different addresses, so it still needs permission.', { y: 2.2 }).show(wide);
    k.explain(pages[1], 'Strange page', 'An opened it by chance. It can ask the browser to call, like any page.', { y: 2.2 }).show(wide);
    k.explain(post, 'Mail carrier', 'this is the browser. It runs errands for every page, then checks the name.', { y: -.42, z: .1, x: wide ? 0 : -.5 });
    const ol = k.explain(other, 'Other machine', 'doesn\'t run in a browser, so nobody holds the mail back.', { y: 1.5, x: wide ? 0 : .15 });
    k.explain(board, 'Known pages list', () => ({ none: 'empty, so the browser hands no letter to any other page.', list: 'only lists your page. Other pages can still ask but can\'t read.', any: 'writes down whoever asks, so strange pages become known too.' }[mode]), { y: 2.6 }).show(wide);
    k.explain(bin, 'Held mail bin', 'replies the page isn\'t allowed to read stay here.', { y: -.34, z: .3 }).show(wide);

    const ok = i => mode === 'any' || mode === 'list' && i === 0;
    const stats = (a = 'Not yet', b = 'Not yet') => { k.stat('hit', hit); k.stat('a', a, a === 'Yes' ? 'good' : a === 'No' ? 'bad' : ''); k.stat('b', b, b === 'Yes' ? 'bad' : b === 'No' ? 'good' : ''); };
    const face = (i, t, bad) => pages[i].scr.set(t, 'none', bad ? C.red : C.navy);
    const reset = t => { hit = 0; post.position.set(-2.05, Y, ROAD); post.rotation.y = 0; clerk.position.y = Y + .3; inHand[0] = inHand[1] = false; ol.cls(''); for (let i = 0; i < 2; i++) { mail[i].visible = false; mail[i].scale.setScalar(1); face(i, t || 'What\'s in\nAn\'s locker?'); } stats(); };
    const reply = i => `May read:
${mode === 'none' ? '(empty)' : mode === 'list' ? 'Little Lockers' : NAMES[i]}`;
    const arrive = async (n, t) => { hit += n; k.stat('hit', hit); k.puff([2.2, 1.6, .6], { color: C.yellow, n: 8 }); k.hop(clerk, {}, .18, 360); await k.wait(t); };
    const ask = () => k.run(async () => {
      reset(); k.note('Both pages ask the browser what\'s in An\'s locker.');
      for (const i of [0, 1]) mail[i].set(`${NAMES[i]}
asks`, COL[i], '#ffffff'); await Promise.all([0, 1].map(i => take(i, Object.values(pageAt(i)))));
      await walk(stop, 1150); k.note('Both slips arrived. The server did both.'); await arrive(2, 650);
      for (const i of [0, 1]) mail[i].set(reply(i), C.white, C.navy); k.note('The replies come back, naming the page allowed to read.'); await walk(-2.05, 1300); const got = ['Not yet', 'Not yet'];
      for (const i of [0, 1]) {
        const y = ok(i); inHand[i] = false; k.note(y ? `The letter says “${NAMES[i]}” may read: handed to the page.` : mode === 'none' ? `The letter names nobody: ${NAMES[i]} may not read it.` : 'The letter says “Little Lockers”, the asker is Strange page: held.', y ? (i ? 'bad' : 'good') : i ? 'good' : 'bad');
        if (y) await k.hop(mail[i], pageAt(i), .5, 620); else { await k.move(mail[i], { x: -.6, y: 1.2, z: 1.55 }, 420); await k.move(mail[i], { y: .6, s: .3 }, 260, k.ease.in); }
        mail[i].visible = false; face(i, y ? 'Locker 12:\n3 items' : 'CORS error\nmail held', !y); got[i] = y ? 'Yes' : 'No'; stats(...got); await k.wait(650);
      }
      k.note({ none: 'Your own page is blocked too, though the server answered in full.', list: 'The known page can read. The strange one can\'t, but its slip still arrived.', any: 'Open to all: the strange page reads An\'s things, if the cookie goes along.' }[mode], mode === 'list' ? 'good' : 'bad');
    });
    const flight = () => k.run(async () => {
      reset('Slip\n“Delete 12”'); k.note('A delete slip is unusual. The browser keeps it home and asks first.');
      for (const i of [0, 1]) mail[i].set(`${NAMES[i]}
delete?`, C.paper, C.navy); await Promise.all([0, 1].map(i => take(i, Object.values(pageAt(i))))); await k.wait(300);
      await walk(stop, 1000); k.note('The desk checks its list and nods or shakes for each page.'); k.puff([2.2, 1.6, .6], { color: C.sky, n: 6 }); await k.wait(350); for (const i of [0, 1]) mail[i].set(`${NAMES[i]}:\n${ok(i) ? 'yes' : 'no'}`, ok(i) ? C.yellow : C.gray, C.navy); await walk(-2.05, 1050);
      const go = [0, 1].filter(ok); for (const i of [0, 1]) { inHand[i] = false; if (!ok(i)) { mail[i].visible = false; face(i, 'Slip stays\nhome', true); } }
      if (!go.length) { k.note('The desk didn\'t nod: neither delete slip has left the browser.', 'bad'); return; }
      k.note(go.length > 1 ? 'The desk nods to every page: the strange page\'s delete goes too!' : 'Little Lockers got a nod, so the real slip goes. The strange one doesn\'t.', go.length > 1 ? 'bad' : 'good');
      for (const i of go) { mail[i].set(`${NAMES[i]}
Delete 12`, COL[i], '#ffffff'); take(i, Object.values(pageAt(i))); } await k.wait(480); go.forEach(i => face(i, 'Sent')); await walk(stop, 1050); go.forEach(i => { inHand[i] = false; mail[i].visible = false; }); await arrive(go.length, 300);
      k.note(go.length > 1 ? 'Now only the desk\'s own permission check can stop the strange page.' : 'Unusual slip: no nod, so it never reaches the server.', go.length > 1 ? 'bad' : 'good');
    });
    const direct = () => k.run(async () => {
      reset(); k.note('Someone else\'s machine calls directly, through no browser.'); ol.cls('yel'); for (let i = 0; i < 3; i++) { k.send(wire, { color: C.orange, speed: 3.2, size: .12 }); await k.wait(170); } await k.wait(650); await arrive(1, 400);
      k.note('The server answers, and nobody in between holds it back.'); for (let i = 0; i < 3; i++) { k.send(wire, { color: C.white, speed: 3.2, size: .12, rev: true }); await k.wait(170); } await k.wait(800); k.puff([.65, 1.4, -1.2], { color: C.orange, n: 12 }); ol.cls('');
      k.note('The list is useless here. To block it, the desk must ask for a card.', 'bad');
    });
    const setMode = m => { mode = m; list.set({ none: 'Known pages\n(none yet)', list: 'Known pages\nLockers', any: 'Known pages\nanyone' }[m], m === 'any' ? C.red : m === 'list' ? C.paper : '#ddd8c8', m === 'any' ? '#ffffff' : C.navy); k.run(async () => reset()); };
    k.tap(pages[0].scr, ask); setMode('none');

    return {
      fit: { center: [0, 1.2, .1], box: [8.4, 2.7, 4.1], az: .06, pol: 1.08, tall: { box: [8.1, 2.7, 3.9], az: .02, pol: 1.05 } },
      stats: [['hit', 'Slips reaching server'], ['a', 'Lockers can read'], ['b', 'Stranger can read']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'None listed'], ['list', 'Set known pages'], ['any', 'Open to all']], value: 'none' },
        { type: 'btn', id: 'ask', label: 'Both pages ask', main: true },
        { type: 'btn', id: 'pre', label: 'Delete slip' },
        { type: 'btn', id: 'dir', label: 'Another machine calls' },
      ],
      hello: 'An has two pages open. Press “Both pages ask” to see which can read.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ none: 'The desk hasn\'t listed any page yet.', list: 'The desk lists exactly one known page. Ask again.', any: 'A common mistake: blocked, so open everything. Ask again.' }[v]); } if (id === 'ask') ask(); if (id === 'pre') flight(); if (id === 'dir') direct(); },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2)) * .025; },
    };
  },
};
