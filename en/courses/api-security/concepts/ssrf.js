// Sân của hãng nhìn từ trên: khách nhờ xe của hãng đi lấy ảnh, địa chỉ lại chỉ vào phòng trong.
export default {
  real: 'Sending the company cart for you',
  map: [['A slip with the destination', 'A URL supplied by the customer'], ['The company cart opens every door', 'A server inside the internal network'], ['A list of places, checked at every leg', 'Allowlist, IP check on every redirect'], ['A barrier before the back room', 'Egress control']],
  plain: 'The company has a driver every inside door opens for. Someone asks: “Fetch me that thing from the back room.” And he really does. So give him a note listing where he may go, and nowhere else.',
  kid: ['Why doesn\'t the bad person just walk in and take it?',
    ['The door is locked to them. It opens only for the company cart, so they send the cart.', '“So they borrow him to get through!” Yes. The cart is family, so nobody asks.'],
    ['Internal services only accept requests from inside the VPC, so they borrow the server.', '“Where\'s Vee-pee-see?” Correct, but all names. Just say the door opens for our own cart.'],
    ['Because that room is far and walking tires your legs. The company cart gets there much faster.', '“So they could drive their own car in?” No, the door stays locked. What matters is whose cart it is.']],
  gaps: [
    ['With a note of allowed places, why check again on the way?', 'On arrival, someone may point elsewhere. Skip the recheck and the cart turns into the back room.', 'Pick “Check on leaving”, then press “Send a detour”.'],
    ['What if the name sounds fine but the real place is the back room?', 'Don\'t trust the name. Look up where it really leads before the cart moves.', 'Pick “Check on leaving”, then press “Odd photo”.'],
    ['What if the driver forgets to look?', 'There\'s still the barrier before the back room. It stays down whether he remembers or not.', 'Pick “Check every leg” to see the barrier come down.'],
  ],
  when: ['Fetching avatars, link previews, importing files from a URL', 'Customers give their own webhook address', 'The server opens a customer\'s page to make a PDF or screenshot'],
  cost: ['Someone must maintain the allowed list, with a line for each new partner', 'If you must allow anywhere, check the IP on each connection, which is harder code', 'Egress control is one more thing to run, monitor and request openings in'],
  numbers: [['Recheck the address', 'at every redirect'], ['Automatic redirect following', 'should be off'], ['OWASP Top 10 2025', 'part of A01']],
  say: 'SSRF is a customer borrowing your server to call places they can\'t reach. If there\'s an allowed list, I use it. Otherwise I resolve the name, block internal ranges, connect to the exact IP I checked, and recheck on every redirect. Outside the code there\'s also egress control. The cost is maintaining both.',
  deep: [
    ['You check the domain, then call. What\'s still open?', 'The name can point to another IP between check and call (DNS rebinding). So resolve once, check every returned IP, IPv4 and IPv6, then connect to that exact IP while keeping the domain for TLS and Host.'],
    ['Customers give webhook addresses, so where does an allowlist come from?', 'Block internal ranges, allow only HTTPS and usual ports, turn off redirects, limit time and response size. Send these calls through a separate proxy in a network zone that can\'t see internal services. Don\'t return the raw content or errors to the customer.'],
    ['What else matters on AWS?', 'An EC2 machine has an internal address that hands out temporary credentials for the role attached to it. Require IMDSv2: you first get a token with a PUT request and a special header, which an ordinary borrowed fetch usually can\'t do. It\'s an extra layer, so still check addresses and keep IAM rights tight.'],
  ],
  quiz: [
    { q: 'A link preview blocks every URL containing an internal host name, yet an internal service still gets called. Why?', a: ['An outside domain points to an internal IP', 'The banned name list isn\'t long enough', 'The internal service has no HTTPS'], ok: 0, why: 'A name is just a label, and anyone with a domain can point it anywhere. Check the IP after resolving. Ban more names and they use another, or write the IP. HTTPS protects the road, it doesn\'t stop callers.' },
    { q: 'A photo sits at an allowed place, but that place replies with a redirect. What should the fetching code do?', a: ['Follow it, since that place was approved', 'Follow if the new address is HTTPS too', 'Stop, check the new address, then go'], ok: 2, why: 'Approving a place doesn\'t approve everywhere it points. HTTPS only says the road is encrypted, not that the destination is allowed. Each leg is a new address, checked like the first.' },
    { q: 'The code already checks URLs carefully. Why still have egress control?', a: ['To make outgoing calls faster', 'Because one missed call gets through', 'Because code can\'t see the target IP'], ok: 1, why: 'A new library, a new service, a function that skips the check: the network still blocks it. It doesn\'t make anything faster. Code can see the IP, it\'s just hard to get right everywhere.' },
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
    const list = k.sign('Allowed:\nPhoto store', 2, 1, { bg: C.white, fg: C.navy }); post.add(list); list.position.set(.1, .78, .45); list.rotation.x = -.5;
    // Kho ảnh ở ngoài phố và tấm biển chỉ đường
    const photo = k.build([[G.box(1.9, 1.3, 1.3, .06), C.white, 0, .65, 0], [G.roof(2.2, .7, 1.7), C.sky, 0, 1.64, 0], [G.box(.5, .8, .06, .02), C.blue, -.5, .42, .66], [G.box(.86, .66, .06, .02), C.wood, .34, .72, .66], [G.box(.72, .52, .04, .01), '#bfe3ef', .34, .72, .7], [G.cone(.2, .3, 4), C.mint, .3, .64, .73, { sz: .1 }], [G.sph(.07, 10), C.yellow, .55, .86, .73, { sz: .3 }]]);
    photo.position.set(4, Y, -1.2);
    const pole = k.build([[G.cyl(.06, .07, 1.1, 10), C.woodDark, 0, .55, 0]]); pole.position.set(4.2, Y, 2.6); const turn = k.sign('← Over to\nback room', 2, .94, { bg: C.orange }); pole.add(turn); turn.position.set(-.05, 1.05, .22); turn.rotation.x = -.35;
    const pic = k.build([[G.box(.7, .56, .08, .03), C.wood, 0, 0, 0], [G.box(.58, .44, .06, .02), '#bfe3ef', 0, 0, .03], [G.cone(.16, .24, 4), C.mint, -.04, -.06, .06, { sz: .1 }]]);
    const guest = k.person(C.orange, { hair: '#4b2f2a' }); guest.position.set(-4.35, Y, 1.05); guest.rotation.y = 1.15;
    const van = k.truck(C.mint), slip = k.sign('', 2.6, 1.04, { bg: C.yellow }); slip.rotation.x = -.45;

    let mode = 'open', lost = false, cargo = null; const HX = -1.95, HZ = 1.05;
    const vl = k.explain(van, 'Company cart', 'the server. Inside the yard, every door opens for it.', { y: 1.35 });
    k.explain(inner, 'Back room', 'locked to outsiders, opens by itself for the company cart.', { y: 1.95 });
    k.explain(photo, 'Photo store', 'a known place out on the street. This is where to go.', { y: 2.15 });
    k.explain(guest, 'Customer', 'can\'t enter the yard, only hands in a slip asking the cart to go.', { y: 1.4 });
    const bl = k.explain(bar, 'Net barrier', 'stops the cart driving into the back room, even if the slip check forgets.', { y: 0, z: 1 });

    const stats = (w, tone) => { k.stat('where', w, tone); k.stat('key', lost ? 'Leaked' : 'Safe', lost ? 'bad' : 'good'); };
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
      post.visible = mode !== 'open'; arm.rotation.x = 0; bar.visible = mode === 'each'; bl.show(mode === 'each'); stats('Not yet');
    };
    const load = async (o, from) => { o.visible = true; slip.visible = false; vl.show(false); o.position.set(...from); await k.hop(o, { x: van.position.x, y: F + 1.35, z: van.position.z }, .7, 480); cargo = o; };
    const home = async () => { note(false); await drive([van.position.x, HZ], [HX, HZ]); const o = cargo; cargo = null; note(false); if (o) await k.hop(o, { x: -3.7, y: Y + .6, z: 2.1 }, .9, 520); };
    const steal = async () => {
      await drive([RX, HZ], [RX, .42]); lampTo(C.mint); k.note('The back room sees its own cart and opens its door.', 'bad'); await k.move(door, { x: -.84 }, 380); stats('Back room', 'bad'); note(false);
      await load(key, key.position.toArray()); await home(); lost = true; stats('Back room', 'bad'); k.puff([-3.7, 1, 2.1], { color: C.yellow, n: 10 });
    };
    const ask = kind => k.run(async () => {
      reset(); pole.visible = kind === 'loop'; slip.set(kind === 'odd' ? 'Get photo at\n‹odd address›' : 'Get photo at\nphoto store', C.yellow, C.navy); note(true); slip.position.set(-3.9, 2.15, 1.05); k.note(kind === 'odd' ? 'A customer asks the cart to fetch a photo from an odd address.' : 'A customer asks the cart to fetch from the known photo store.');
      await k.wait(800); await k.hop(slip, { x: HX, y: F + 1.95, z: HZ }, .5, 520);
      if (mode !== 'open') {
        await drive([-1.75, HZ]); k.note('Look up where the address really leads, then check the list.'); await k.wait(900);
        if (kind === 'odd') { slip.set('Really the\nback room', C.red, '#fff'); k.note('The real place is the back room, not on the list.', 'bad'); await k.shake(van, 600, .05); await k.wait(700); stats('Blocked', 'good'); note(false); k.note('The cart stays put. The key in the room is safe.', 'good'); return; }
        k.note('It\'s on the list, off goes the cart.'); await k.move(arm, { rx: 1.35 }, 320);
      }
      if (kind === 'odd') { k.note('Wherever the slip says, the cart goes.'); await steal(); k.note('The customer stands outside yet gets the back room\'s key.', 'bad'); return; }
      await drive([3.45, HZ]); stats('Photo store', 'good');
      if (kind === 'loop') {
        k.note('On arrival, a sign points back into the back room.'); slip.set('Carry on to\nback room', C.orange, C.navy); await k.wait(900);
        if (mode !== 'each') { k.note('Right on leaving, but nobody checks again at the turn.', 'bad'); await steal(); k.note(mode === 'chk' ? 'One check isn\'t enough: the turn is where the trick is.' : 'A detour via a known place, and the key is still lost.', 'bad'); return; }
        slip.set('Not on\nthe list', C.red, '#fff'); k.note('A new address is checked like the first one: stop.', 'good'); await k.shake(van, 550, .05); await k.wait(500); stats('Stopped at turn', 'good'); await home(); k.puff([RX, 1, -.4], { color: C.mint, n: 8 }); k.note('Even if a check is forgotten, the barrier stays down.', 'good'); return;
      }
      await load(pic, [4.3, 1, -.4]); await home(); k.note('Right place, and it brings back the right photo.', 'good');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('open');

    return {
      fit: { center: [0, .7, 0], box: [10, 2.2, 5.4], az: .1, pol: .88, tall: { box: [9.8, 1.9, 5], az: .03, pol: .84 } },
      stats: [['where', 'Cart reached'], ['key', 'Back room key']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Goes anywhere'], ['chk', 'Check on leaving'], ['each', 'Check every leg']], value: 'open' },
        { type: 'btn', id: 'odd', label: 'Odd photo', main: true },
        { type: 'btn', id: 'loop', label: 'Send a detour' },
        { type: 'btn', id: 'ok', label: 'Real photo' },
      ],
      hello: 'Press “Odd photo” and watch where the cart goes.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ open: 'The cart goes wherever the slip says, and nobody checks.', chk: 'The cart only goes to listed places, checked once on leaving.', each: 'Every turn is checked, plus a barrier before the back room.' }[v]); }
        if (id === 'odd' || id === 'loop' || id === 'ok') ask(id);
      },
      tick(dt, t) { guest.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
