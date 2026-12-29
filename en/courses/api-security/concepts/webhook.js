export default {
  real: 'The news bell',
  map: [['Driving over to ask every 5 s', 'Polling: repeated GET'], ['A bell cord to the partner\'s house', 'POST to their registered URL (webhook)'], ['A stamp with the time on the note', 'HMAC-SHA256 over body + timestamp'], ['A log of note numbers received', 'Dedupe by event id']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Running to a friend\'s every five minutes to ask about a gift is tiring. So both houses string a cord with a bell. When there\'s a gift, your friend rings it and sends a stamped note, so you know it\'s really them.',
  kid: ['What if someone else rings the bell to trick me?',
    ['The note must carry your friend\'s own stamp. No stamp, you throw it away.', '“So a stranger can ring all they like!”'],
    ['You must verify the HMAC signature in the webhook header before processing.', '“What\'s H-Mack?” Correct, but for her just mention the stamp.'],
    ['The bell cord is hidden inside the wall, so no stranger can ever reach it.', '“What if someone finds out where?” Yes, someone will. Hiding isn\'t enough, you must check the stamp.']],
  gaps: [
    ['If I\'m asleep, is the news lost?', 'Not right away. With no answer, your friend waits and rings again, longer each time. Silent for days, they stop.', 'Pick “With bell”, then press “Partner asleep”.'],
    ['Ring twice, will I think there are two gifts?', 'Each note has its own number. If it\'s already written down, you just say “got it” and add nothing.', 'Press “Partner asleep” and watch “Orders logged” on the last ring.'],
    ['What if someone picks up an old stamped note and resends it?', 'The note shows the time, and the time is in the stamp too. Older than five minutes, you refuse it.', 'Pick “Bell + stamp”, then press “Fake news”.'],
  ],
  when: ['Partners need to know right away: new order, payment made', 'Events are rare, so most checks come back empty', 'Telling them a long job is done (pairs with 202)'],
  cost: ['You need a resend queue, a log of every send and a manual resend button', 'The receiver must open a public URL, verify stamps and dedupe', 'News can arrive late, twice or out of order'],
  numbers: [['Asking every 5 seconds, one day', '17,280 calls'], ['Reject messages older than', '~5 minutes'], ['Usual delivery guarantee', 'at least once']],
  say: 'Instead of partners asking nonstop, I POST to their registered URL when something happens. The body is signed with HMAC-SHA256 including the time. No 2xx back means resend, with growing gaps. Since delivery is at least once, they dedupe by event id, and there\'s still an API to reconcile.',
  deep: [
    ['Where does signature checking often go wrong?', 'Compute it over the exact bytes received: parsing JSON and rewriting it easily breaks the signature. Compare with a constant-time function, and check the signed time too. The sender must re-sign with a fresh time on each resend, and sign with both keys during key rotation.'],
    ['Should the receiver process it while receiving?', 'No. Verify, save to the database or a queue, return 2xx within seconds, then work later. Reply 2xx before saving and a crash loses the message. Reply after working and you may time out, so the sender assumes failure and sends more.'],
    ['Customers type in their own receiving URL. What\'s the danger?', 'Your server becomes their errand runner and can be led into your internal network (SSRF). Allow only HTTPS, check the IP after resolving the name and connect to that exact IP, don\'t follow redirects, and send from a separate network that can\'t reach inside.'],
  ],
  quiz: [
    { q: 'A partner reports each order is credited twice, though you have one event. Where\'s the root fix?', a: ['You send it exactly once and never resend', 'They record the event id and skip repeats', 'You raise your timeout to avoid resending'], ok: 1, why: 'The “got it” reply can be lost, so resending is a must, or news gets lost. A longer timeout only means fewer repeats. Recording the event id in the same transaction as the crediting is what stops double credit.' },
    { q: 'A “delivered” message arrives before the “on the way” one for the same order. What\'s the safe way?', a: ['Go by the time your machine received it', 'Make the sender wait before sending the next', 'Call the API to read the latest order status'], ok: 2, why: 'Arrival time is exactly what\'s wrong. Sending one by one means one stuck message blocks all. Treat a message as a nudge and reread the order (or compare versions), and any order works.' },
    { q: 'A partner\'s server is down two days and 40,000 messages bounce back. What should you do?', a: ['Back off, pause, then allow replay', 'Resend every second until it works', 'Drop them all and let them sort it out'], ok: 0, why: 'Hammering every second knocks them down again as they wake. Dropping loses orders. Back off, tell them, pause, and keep messages to replay or let them catch up via the API.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, RZ = 1.35, HOME = 3.5, STOP = -1.6;
    k.build([[G.box(11.4, Y, 5, .06), '#dbe3c6', 0, Y / 2, 0], [G.box(11.4, .03, 1.25, .01), '#a9b3ad', 0, Y + .015, RZ], ...Array.from({ length: 9 }, (_, i) => [G.box(.6, .02, .08, .005), '#f3efe4', -4.9 + i * 1.22, Y + .035, RZ])]);
    // Dãy tủ của Tủ Nhỏ, một ngăn để trống chờ đơn mới
    const parts = [[G.box(3.1, 2.5, .8, .06), C.blue, 0, 1.25, 0], [G.box(3.3, .14, 1, .04), C.navy, 0, 2.55, 0]], hue = [C.white, C.sky, C.white, C.mint, C.sky, C.white];
    for (let i = 0; i < 12; i++) { const x = -1.11 + i % 4 * .74, y = .5 + (i / 4 | 0) * .75; parts.push(i === 7 ? [G.box(.66, .66, .03, .01), C.dark, x, y, .4] : [G.box(.66, .66, .06, .04), hue[i % 6], x, y, .41], ...(i === 7 ? [] : [[G.sph(.04, 8), C.dark, x + .22, y, .46]])); }
    const box = k.build(parts); box.position.set(-3.75, Y, -.85);
    const name = k.sign('Little Lockers', 1.5, .42, { bg: C.yellow, fg: C.navy }); box.add(name); name.position.set(-.5, 2.82, .1);
    const door = k.build([[G.box(.66, .66, .06, .04), C.yellow, .33, 0, 0], [G.sph(.04, 8), C.dark, .55, 0, .05]]); box.add(door); door.position.set(.78, 1.25, .42);
    const CELL = [-2.64, Y + 1.0, -.35], pack = k.crate(C.wood, .46);
    // Nhà Giao Lẹ, xe và chỗ soi dấu
    const home = k.build([[G.box(2.6, 1.7, 1.5, .06), C.white, 0, .85, 0], [G.box(2.8, .16, 1.7, .05), C.orange, 0, 1.76, 0], [G.box(1.3, 1.1, .05, .02), '#8a7a6c', .45, .58, .75], ...[0, 1, 2, 3].map(i => [G.box(1.24, .03, .03, .01), '#b9a996', .45, .25 + i * .24, .78]), [G.box(.55, .5, .04, .02), '#ffe9a8', -.75, 1, .75, { f: 'glow' }]]); home.position.set(4.05, Y, -.85);
    const hn = k.sign('Speedy', 1.5, .42, { bg: C.orange, fg: '#fff' }); home.add(hn); hn.position.set(.3, 2.08, .5);
    const truck = k.truck(C.orange), man = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }); man.position.set(2.15, Y, -.15);
    // Loa, dây và chuông
    const horn = k.build([[G.cyl(.05, .06, .8, 10), C.steel, 0, .1, 0], [G.cyl(.34, .08, .5, 20), C.yellow, .2, .55, 0, { rz: -Math.PI / 2 }], [G.box(.24, .24, .24, .04), C.navy, -.12, .55, 0]]); horn.position.set(-2.3, Y + 2.65, -.85);
    const pole = k.build([[G.cyl(.06, .08, 3, 10), C.woodDark, 0, 1.5, 0], [G.box(.7, .08, .08, .02), C.woodDark, 0, 2.85, 0]]); pole.position.set(.35, Y, -1.1);
    const bell = k.build([[G.lathe([[0, .42], [.1, .4], [.17, .28], [.2, .12], [.3, 0], [0, 0]]), C.yellow, 0, -.45, 0], [G.sph(.07, 10), C.woodDark, 0, -.47, 0], [G.cyl(.02, .02, .12, 6), C.steel, 0, 0, 0]]), arm = k.build([[G.box(.09, 2.75, .09, .02), C.steel, 0, 1.37, 0], [G.box(.5, .09, .09, .02), C.steel, -.2, 2.72, 0]]); arm.position.set(2.62, Y, -.85); bell.position.set(2.28, Y + 2.68, -.85);
    const way = k.path([[-1.85, Y + 3.2, -.85], [.35, Y + 2.98, -1.05], [2.28, Y + 2.75, -.85]]), wire = k.pipe(way, { color: C.navy, r: .025 });
    const lens = k.build([[G.torus(.3, .05), C.navy, 0, .3, 0], [G.cyl(.28, .28, .02, 24), C.sky, 0, .3, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.05, .05, .5, 10), C.navy, 0, -.25, 0]]); man.add(lens); lens.position.set(-.5, .75, .15);
    // Tờ tin có con dấu, và kẻ lạ
    const msg = k.sign('Order 88', 1.15, .6, { bg: C.yellow, fg: C.navy }), seal = k.build([[G.cyl(.19, .21, .06, 12), C.mint, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.11, .11, .08, 5), '#eafff5', 0, 0, 0, { rx: Math.PI / 2 }]]); msg.add(seal); seal.position.set(.52, -.26, .03);
    const thief = k.person('#4c5257', { hat: 'cap', hatColor: '#2d3236' });
    const ask = k.label(truck, 'Any orders?', { y: 1.75 }).show(false), rep = k.label([-3.2, 1.75, -.3], '', { tone: 'navy' }).show(false), zzz = k.label([4.5, .75, 0], 'Asleep', { tone: 'off' }).show(false), cut = k.label([.35, 3.75, -1], 'Offline', { tone: 'hot' }).show(false);

    let mode = 'ask', trip = 0, lag = 0, got = 0, fake = false; const pos = new THREE.Vector3();
    k.explain(box, 'Your server', () => mode === 'ask' ? 'sits still and only answers when asked.' : 'tells the partner itself when a new order comes.', { y: 3.1, x: -.6 });
    k.explain(home, 'Partner\'s server', () => mode === 'ask' ? 'has to come over and ask to learn of orders.' : 'opens a URL to receive news and only moves when the bell rings.', { y: 2.4, x: .5 });
    const bl = k.explain(bell, 'The bell', 'Speedy\'s receiving URL. Anyone who knows it can call it.', { y: .3 });
    const ll = k.explain(man, 'Stamp checker', 'recomputes the stamp with the key both sides hold and checks it matches.', { y: -.62 });
    k.tap(truck, () => k.note('Speedy\'s van: every trip burns fuel, order or not.'));
    const stats = () => { k.stat('trip', trip, trip > 1 || fake ? 'bad' : trip ? 'good' : ''); k.stat('lag', lag ? lag.toLocaleString('en') + ' s' : 'not yet', lag > 1 ? 'bad' : lag ? 'good' : ''); k.stat('got', got, got ? (fake ? 'bad' : 'good') : ''); };
    const hide = () => { msg.visible = thief.visible = pack.visible = false; [ask, rep, zzz, cut].forEach(l => l.show(false)); };
    const reset = () => { trip = lag = got = 0; fake = false; hide(); k.state(home, null); door.rotation.y = 0; bell.rotation.z = 0; truck.position.set(HOME, Y, RZ); truck.rotation.y = Math.PI; msg.set('Order 88'); seal.visible = mode === 'seal'; stats(); };
    const order = async () => { pack.visible = true; pack.position.set(CELL[0], CELL[1], CELL[2]); k.pop(pack); k.puff(CELL, { color: C.yellow, n: 10 }); await k.move(door, { ry: -1.9 }, 350); };
    const drive = (x, ms, load) => { truck.rotation.y = x < truck.position.x ? Math.PI : 0; const a = truck.position.x; return k.tween(ms, t => { truck.position.x = a + (x - a) * t; if (load) pack.position.set(truck.position.x - .25, Y + 1.12, RZ); }); };
    const load = async () => { await k.hop(pack, { x: STOP - .25, y: Y + 1.12, z: RZ }, .8, 420); door.rotation.y = 0; };
    const ring = () => { k.puff(bell.position, { color: C.yellow, n: 8 }); return k.tween(520, t => { bell.rotation.z = Math.sin(t * 30) * .45 * (1 - t); }, k.ease.lin); };
    const fly = (a, b, ms) => { msg.visible = true; return k.tween(ms, t => { way.at(a + (b - a) * t, pos); msg.position.set(pos.x, pos.y - .37, pos.z + .36); }); };
    const down = () => k.move(msg, { x: 1.13, y: Y + 1.31, z: -.15 }, 380); // con dấu nằm đúng sau kính soi

    const polling = async () => {
      for (let i = 1; i <= 3; i++) {
        k.note(i < 3 ? (i > 1 ? '5 seconds later it drives over again, and returns empty again.' : 'Every 5 seconds, Speedy drives over to ask.') : 'Order 88 sits waiting until the next trip finds it.', i > 1 ? 'bad' : '');
        await drive(STOP, 760); trip++; ask.show(true); if (i > 2) lag = 4; stats(); await k.wait(320); rep.text(i > 2 ? 'Yes, order 88' : 'Not yet').show(true); await k.wait(480); ask.show(false); rep.show(false);
        if (i > 2) { await load(); got = 1; stats(); await drive(HOME, 760, true); } else await Promise.all([drive(HOME, 760), i === 2 ? k.wait(260).then(order) : null]);
      }
      k.note('One hit in three trips. A day is 17,280 asks, mostly empty.', 'bad');
    };
    const calling = async () => {
      k.note('A customer just left a parcel: order 88. Little Lockers reports it at once.'); await order(); k.shake(horn, 500, .04); await fly(0, .86, 1000); lag = .3; stats(); await ring();
      if (mode === 'seal') { await down(); k.note('Stamp matches and the time is fresh: it\'s really Little Lockers.', 'good'); k.puff(msg.position, { color: C.mint, n: 10 }); await k.wait(700); }
      msg.visible = false; got = trip = 1; stats(); await drive(STOP, 800); await load(); await drive(HOME, 800, true);
      k.note(mode === 'seal' ? 'One trip, one order, and surely real news.' : 'One trip, one order. But anyone can ring this bell.', mode === 'seal' ? 'good' : '');
    };
    const forge = async () => {
      thief.visible = true; thief.position.set(-.45, Y, -.2); thief.rotation.y = .5; k.pop(thief); seal.visible = false; msg.set('Order 99', '#e9e3d4'); fake = mode !== 'seal';
      k.note('A stranger who knows the URL sends a made-up order 99.', 'bad'); msg.visible = true; msg.position.set(.15, Y + 1, .1); await k.wait(500); way.at(.5, pos); await k.move(msg, { x: pos.x, y: pos.y - .37, z: pos.z + .36 }, 420); await fly(.5, .86, 450); await ring();
      if (mode === 'bell') {
        msg.visible = false; got = trip = 1; stats(); k.note('Speedy believes it, logs it and sends the van.', 'bad'); await drive(STOP, 900); ask.text('Get order 99').show(true); await k.wait(300); rep.text('No such order!').show(true); await k.wait(900); ask.show(false).text('Any orders?'); rep.show(false); await drive(HOME, 700);
        k.note('The log has a ghost order and the van went for nothing. Real news needs proof.', 'bad'); return;
      }
      await down(); k.note('No Little Lockers stamp: tossed, the van stays.', 'good'); await k.wait(700); k.puff(msg.position, { color: C.red, n: 12 }); msg.visible = false; await k.wait(500);
      msg.set('Order 88\nyesterday', '#e9e3d4'); seal.visible = true; msg.position.set(.15, Y + 1, .1); msg.visible = true; k.note('They pick up an old note with a genuine stamp and resend it…', 'bad'); await k.wait(700); await down();
      k.note('The stamp is right but the time is over 5 minutes old: tossed too.', 'good'); await k.wait(700); k.puff(msg.position, { color: C.red, n: 12 }); msg.visible = false;
    };
    const asleep = async () => {
      k.state(home, 'dead'); zzz.show(true); k.note('Speedy\'s machine is down. Right then, order 88 comes in.'); await order();
      for (let i = 0; i < 2; i++) { await fly(0, .86, 700); k.note(i ? 'Still silent. Next wait is longer: 1 min, 5 min, 30 min…' : 'No answer. Little Lockers keeps the message and tries later.', 'bad'); await k.shake(msg, 350); await fly(.86, 0, 450); msg.visible = false; await k.wait(i ? 900 : 350); }
      k.state(home, null); zzz.show(false); k.note('They\'re back, the news arrives and order 88 is logged.', 'good'); await fly(0, .86, 700); got = 1; stats(); k.stat('lag', '6 minutes'); await ring(); msg.visible = false;
      cut.show(true); k.note('But the “got it” reply was lost, so Little Lockers thinks it failed and reports again.'); await k.wait(1000); cut.show(false); await fly(0, .86, 700); await ring(); msg.visible = false;
      k.note('This note\'s number is already logged: just reply “got it”, add nothing.', 'good');
    };
    const start = f => k.run(async () => { reset(); await f(); });
    const setMode = m => { mode = m; const on = m !== 'ask'; for (const g of [horn, bell, arm, pole]) k.state(g, on ? null : 'ghost'); wire.visible = on; lens.visible = m === 'seal'; bl.text(on ? 'The bell' : 'No bell yet'); ll.show(m === 'seal'); k.run(async () => reset()); };
    setMode('ask');

    return {
      fit: { center: [.1, 1.55, 0], box: [11.3, 3.6, 4.2], az: .1, pol: 1.16, tall: { box: [11.3, 3.6, 3.4], az: .06, pol: 1.12 } },
      stats: [['trip', 'Trips'], ['lag', 'Learns after'], ['got', 'Orders logged']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ask', 'Keep asking'], ['bell', 'With bell'], ['seal', 'Bell + stamp']], value: 'ask' },
        { type: 'btn', id: 'new', label: 'New order', main: true },
        { type: 'btn', id: 'fake', label: 'Fake news' },
        { type: 'btn', id: 'zzz', label: 'Partner asleep' },
      ],
      hello: 'Speedy wants to hear of orders. Press “New order” to see how they find out.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ ask: 'Little Lockers sits still, so Speedy must drive over to ask.', bell: 'Now Little Lockers calls over on each order. Try “Fake news” too.', seal: 'Every note is stamped with the time. Press “Fake news” again.' }[v]); return; }
        if (mode === 'ask' && id !== 'new') { k.note(id === 'fake' ? 'No bell yet, so nobody can ring it falsely. Pick “With bell” first.' : 'If you ask yourself, you just ask again after waking and lose nothing. Pick “With bell” and retry.'); return; }
        start(id === 'new' ? (mode === 'ask' ? polling : calling) : id === 'fake' ? forge : asleep);
      },
    };
  },
};
