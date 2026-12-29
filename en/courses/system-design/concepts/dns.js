const IPS = ['203.0.113.12', '203.0.113.47', '203.0.113.7', '203.0.113.88', '203.0.113.31'];
export default {
  real: 'Phone book',
  map: [['An easy shop name', 'Domain name (cloudtea.example)'], ['House number', 'IP address'], ['Phone book desk', 'DNS server'], ['A note with the house number', 'DNS cache, expiry is the TTL']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You remember “Grandma\'s house”, not its number. Computers can only find places by number. So there\'s a phone book: you say the name, it gives the number.',
  kid: ['If Grandma moves, do we have to learn it all over again?',
    ['No. You still use the same name, only the number in the phone book changes.', '“So you only fix it in one place!”'],
    ['No. Just update the A record and wait for resolvers to let the TTL run out.', '“Who\'s Tee Tee El?” Right idea, but all jargon. Try a phone book and house numbers instead.'],
    ['Yes. When you move, you change your name too, then go tell everyone one by one.', '“Then what\'s the phone book for?” The name stays the same, only the number behind it changes.']],
  gaps: [
    ['Do you have to ask the phone book every time?', 'No. Ask once, write it on a note and reuse it until the note expires.', 'Pick “With DNS”, then press “Visit site” twice.'],
    ['What if Grandma moves but the note still has the old number?', 'You\'ll go to the old house for a while, until the note expires and you ask again.', 'Press “Shop moves”, then “Visit site”.'],
    ['What if the phone book gets lost?', 'Nobody can find the way, though the house is still there. So copies are kept in many places.'],
  ],
  when: ['Every website with a domain name', 'You want to change servers without users noticing', 'Sending users to the nearest region (GeoDNS)'],
  cost: ['The first lookup costs an extra ~20–100 ms', 'A new IP only fully spreads after the TTL runs out', 'If DNS is down, nobody can find a server that\'s still running'],
  numbers: [['First lookup', '~20–100 ms'], ['Already cached', '~0 ms'], ['Common TTL', '1 minute–1 day']],
  say: 'The domain points to the load balancer\'s IP, not at a server. A day before moving infrastructure, I lower the TTL to 60 seconds so most users switch over within minutes.',
  deep: [
    ['What steps does DNS take to find an IP?', 'Your device checks its cache, then asks your provider\'s resolver. That asks the root, the .vn servers, then the domain\'s own name server, and remembers the answer.'],
    ['Can DNS be used to balance load?', 'Only roughly: return several IPs, or one per region. Caching makes it slow to react when a server goes down, so you still need a load balancer.'],
    ['How is an A record different from a CNAME?', 'An A record points a name straight to an IP. A CNAME points one name to another, often to connect a domain to a CDN.'],
  ],
  quiz: [
    { q: 'Tonight you move a site to a new server and the TTL is 24 hours. What should you do the day before?', a: ['Lower the TTL to about 1 minute', 'Raise the TTL to 7 days', 'Delete the old DNS record entirely'], ok: 0, why: 'A short TTL makes users ask again soon and get the new IP. Lower it early enough for the old TTL to run out before the move.' },
    { q: 'You just changed the IP, but some users still reach the old server. Why?', a: ['The load balancer is set up wrong', 'Their devices still cache the old IP', 'Your domain name has expired'], ok: 1, why: 'Browsers, computers and providers all remember the IP until the TTL runs out. Keep the old server running a while.' },
    { q: 'With 5 servers, where should the domain point?', a: ['At the strongest server\'s IP', 'At the main database\'s IP', 'At the load balancer\'s address'], ok: 2, why: 'Users only know one stable address. Adding or removing servers behind it doesn\'t touch DNS.' },
  ],

  demo(k) {
    const { G, C } = k, HX = i => -.3 + i * 1.32, HZ = -1.55, roofs = [C.sky, C.orange, C.pink, C.mint, C.purple];
    k.platform(12, 6.4, '#dbe7d2', .14);
    k.build([[G.box(11.6, .02, 1.1, .01), '#cfd3cb', 0, .15, .35], ...Array.from({ length: 10 }, (_, i) => [G.box(.55, .02, .07, .01), '#ffffff', -5.2 + i * 1.15, .163, .35])]);
    const houses = roofs.map((c, i) => { const g = k.build(() => [[G.box(1.1, 1.5, 1, .05), C.white, 0, .75, 0], [G.cone(.95, .7, 4), c, 0, 1.84, 0, { ry: Math.PI / 4 }], [G.box(.32, .62, .05, .02), C.woodDark, 0, .31, .5], [G.box(.24, .24, .05, .02), '#ffe9a8', -.34, .72, .5], [G.box(.24, .24, .05, .02), '#ffe9a8', .34, .72, .5]], 'dnsh' + i); g.position.set(HX(i), .14, HZ); const s = k.sign('…' + IPS[i].slice(6), 1.04, .34, { bg: C.navy, fg: '#fff' }); s.position.set(HX(i), 1.32, HZ + .52); return g; });
    [[-5.4, -2.5], [5.5, 1.9], [-3.5, 2.6]].forEach(([x, z]) => k.tree(.9).position.set(x, .14, z));
    // Quầy danh bạ
    const kiosk = k.build([[G.box(1.7, .9, .7, .05), C.blue, 0, .45, 0], [G.box(1.9, .09, .9, .04), C.white, 0, .94, 0], [G.box(.62, .06, .5, .02), C.paper, -.3, 1.08, 0, { rz: .22 }], [G.box(.62, .06, .5, .02), C.paper, .3, 1.08, 0, { rz: -.22 }], [G.box(.42, .01, .05, .004), C.navy, -.3, 1.12, -.1, { rz: .22 }], [G.box(.42, .01, .05, .004), C.navy, -.3, 1.12, .05, { rz: .22 }], [G.box(.42, .01, .05, .004), C.navy, .3, 1.12, -.1, { rz: -.22 }], [G.box(.42, .01, .05, .004), C.navy, .3, 1.12, .05, { rz: -.22 }], [G.box(.09, 2.3, .09, .02), C.white, -.85, 1.15, -.4], [G.box(.09, 2.3, .09, .02), C.white, .85, 1.15, -.4], [G.box(2.1, .12, 1.2, .05), C.yellow, 0, 2.32, -.1]]);
    const clerk = k.person(C.yellow, { hair: '#40322b' }); clerk.position.set(0, .05, -.68);
    const desk = k.group(kiosk, clerk); desk.position.set(-2.75, .14, -1.3);
    const shop = k.build(() => [[G.cyl(.3, .22, .6, 22), '#ffcf9a', 0, .3, 0], [G.cyl(.33, .33, .07, 22), '#ffffff', 0, .63, 0], [G.cyl(.04, .04, .5, 8), C.red, .07, .85, 0, { rz: -.16 }], [G.sph(.05, 8), '#3b2320', -.12, .12, .2], [G.sph(.05, 8), '#3b2320', .05, .1, .23], [G.sph(.05, 8), '#3b2320', .16, .17, .17]]);
    const me = k.person(C.red, { hair: '#6b3a2a' }), home = [-4.7, .14, 1.8];
    const card = k.sign(IPS[2], 1.35, .4, { bg: C.paper, fg: C.navy }); card.renderOrder = 5;
    let mode = 'off', target = 2, cached = -1, tries = 0;
    const kl = k.explain(desk, 'Phone book (DNS)', () => mode === 'off' ? 'not here yet, so you must memorize every house\'s number.' : 'turns a domain name into a house number. Answers are remembered for a while.', { y: 2.75 });
    const ml = k.explain(me, 'Browser', () => cached >= 0 ? 'holds a note with the house number (cache), used until the TTL expires.' : 'knows only the domain name, and needs an IP number to get there.', { y: 1.5 });
    houses.forEach((h, i) => k.tap(h, () => k.note(`House ${IPS[i]}: a server. The number doesn't tell you which shop.`)));
    const step = (x, z, ms) => { const q = me.position; me.rotation.y = Math.atan2(x - q.x, z - q.z); return k.move(me, { x, z }, ms); };
    const show = () => { k.stat('n', tries, tries > 1 ? 'bad' : ''); k.stat('c', cached < 0 ? 'none yet' : '.' + IPS[cached].split('.')[3], cached >= 0 ? (cached === target ? 'good' : 'bad') : ''); };
    const reset = () => { me.position.set(...home); me.rotation.y = .7; card.visible = cached >= 0; tries = 0; ml.text('Go to cloudtea.example').cls(''); houses.forEach(h => k.state(h, null)); shop.position.set(HX(target), 2.3, HZ); shop.visible = false; show(); };
    const knock = async i => {
      await step(HX(i), .55, 260 + Math.abs(HX(i) - me.position.x) * 190); me.rotation.y = Math.PI; await k.wait(180); tries++; show();
      if (i !== target) { k.state(houses[i], 'hot'); k.puff([HX(i), 1.3, HZ + .6], { n: 8, color: C.red }); await k.wait(480); k.state(houses[i], null); return false; }
      k.state(houses[i], 'good'); shop.visible = true; k.pop(shop); k.puff([HX(i), 2.2, HZ + .3], { n: 16, color: [C.yellow, C.pink, C.mint] }); me.rotation.y = 0; ml.text('Made it!').cls('good'); return true;
    };
    const askDesk = async () => { await step(-2.75, .5, 850); me.rotation.y = Math.PI; k.note('Asking the phone book: what number is cloudtea.example?'); await k.tween(650, t => { clerk.rotation.z = Math.sin(t * 20) * .08; }, k.ease.lin); clerk.rotation.z = 0; cached = target; card.set(IPS[target]); card.visible = true; k.puff([-2.75, 1.6, -.6], { n: 8, color: C.yellow }); show(); await k.wait(450); };
    const visit = () => k.run(async () => {
      reset();
      if (mode === 'off') {
        k.stat('ms', '–'); k.note('No phone book: you know the shop\'s name, not its number.');
        for (const i of [0, 1, 3, 4]) await knock(i);
        ml.text('No luck, can\'t find it').cls('hot'); return k.note('Computers only go by numbers. Nobody can remember 203.0.113.7.', 'bad');
      }
      if (cached >= 0) {
        k.stat('ms', '~0 ms', 'good'); k.note('The number\'s still on your note (cache), no need to ask.');
        if (await knock(cached)) return k.note('Next visits are faster because the address is remembered. How long depends on the TTL.', 'good');
        k.note('The shop moved, but your note has the old number. Wait for the TTL to run out, then ask again.', 'bad'); ml.text('Wrong house').cls('hot'); await k.wait(1500); cached = -1; card.visible = false; show(); ml.text('TTL out, ask again').cls('');
      }
      k.stat('ms', '~50 ms', 'warn'); await askDesk(); await knock(target); k.note('Easy names for people, house numbers for machines. DNS connects the two.', 'good');
    });
    const setMode = m => { mode = m; k.state(desk, m === 'off' ? 'ghost' : null); kl.text(m === 'off' ? 'No phone book yet' : 'Phone book (DNS)').cls(m === 'off' ? 'off' : 'yel'); cached = -1; k.run(async () => { reset(); k.stat('ms', '–'); }); };
    setMode('off');
    return {
      fit: { center: [0, 1.4, 0], box: [11.6, 3.5, 5.6], az: .16, pol: 1.02, tall: { az: .1, pol: .95 } },
      stats: [['n', 'Doors knocked'], ['ms', 'Lookup time'], ['c', 'Cached number']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'No DNS'], ['on', 'With DNS']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Visit site', main: true },
        { type: 'btn', id: 'mv', label: 'Shop moves' },
      ],
      hello: 'You only know the shop\'s name. Press “Visit site” and see if you find it.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'on' ? 'The phone book desk is here. Visit twice to see the cache.' : 'Just a name, no house number.'); }
        if (id === 'go') visit();
        if (id === 'mv') { target = target === 2 ? 4 : 2; k.run(async () => { reset(); shop.visible = true; shop.position.x = HX(target === 2 ? 4 : 2); await k.hop(shop, { x: HX(target) }, 1.5, 900); await k.wait(500); shop.visible = false; k.note(cached >= 0 ? 'The shop changed servers, so it has a new IP. You still hold the old number. Try visiting.' : 'The shop moved to another house. The phone book has the new number.', cached >= 0 ? 'bad' : ''); show(); }); }
      },
      tick(dt, t) { if (card.visible) card.position.set(me.position.x + .95, .95 + Math.sin(t * 3) * .03, me.position.z + .2); me.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
