export default {
  real: 'Lockers with signal lights',
  map: [['Light colors on top of the lockers', 'Status code: 2xx, 4xx, 5xx'], ['Yellow light: the slip is wrong', '4xx: client error'], ['Red light: the machine failed', '5xx: server error'], ['A note saying exactly what\'s wrong', 'problem+json: code for apps, text for people']],
  plain: 'You tap to open a locker. Green means done. Yellow means your slip is wrong, so fix it. Red means the locker is broken, not your fault, try again later. A note comes with it saying exactly what\'s wrong.',
  kid: ['Why not turn on green and write “something\'s wrong” on the note?',
    ['Because the app looks at the light first. If it sees green, it says done and never reads the note.', '“Oh, green but broken is a trick!”'],
    ['Because the client relies on the status code to retry, while the body only carries the details.', '“Stay-tus what?” Correct, but you\'ve lost her. Just talk about the light colors.'],
    ['Because notes often get wet and the words smudge, but a light stays on and is easier to see.', '“So if the note is clear, any light will do?” No. However clear the note, the app still checks the light to know if it\'s done.']],
  gaps: [
    ['Yellow because a box is empty. Can I send the same slip again?', 'No. A wrong slip is still wrong the tenth time. Fill in the missing box, then send it.', 'Pick “Right colors” and “Missing field”, then press “Send slip”.'],
    ['The light\'s red. What if I keep tapping?', 'A tired locker gets even more tired. Wait a bit, try again, and wait longer each time.', 'Pick “Right colors” and “Machine down”, then press “Send slip”.'],
    ['Should the note list everything broken inside the locker?', 'No. A bad guy reading it would learn the weak spots. Just write a number, and the repair person looks it up.'],
  ],
  when: ['Every API, from day one', 'The app must decide: fix the slip, wait or retry', 'Partners write software that calls you'],
  cost: ['Error codes are promises: rename one and old apps break', 'Every service and gateway must return the same error format', 'Too much detail shows bad guys the way'],
  numbers: [['The slip\'s content is wrong', '422'], ['Machine taking a break', '503'], ['Error response format', 'RFC 9457']],
  say: 'Status codes let machines decide: 2xx is done, 4xx means fix the request, 429 and 503 mean wait for Retry-After, then retry (POST needs an Idempotency-Key). All errors use problem+json: a stable code for machines, plain words for people, a trace ID for on-call. The cost: error codes become promises you can\'t casually change.',
  deep: [
    ['Why not return 200 and put the error in the body? Isn\'t that simpler?', 'Because HTTP libraries, gateways, caches and monitoring charts all read the status code. Return 200 and alerts stay silent, and the error may be cached as a real result. GraphQL is the well-known exception: errors often sit in errors with HTTP 200, so monitor it separately.'],
    ['Which errors may the client retry on its own?', '429, 502, 503, 504: wait for Retry-After, or else back off with a little randomness and a maximum number of tries. Most other 4xx errors fail again if resent as is. The trap: 500, 502 and 504 don\'t mean nothing happened, so only retry a POST with an Idempotency-Key.'],
    ['400, 409, 422, then 403, 404: how do you choose?', '400 means the request can\'t be parsed, 422 means it parses but the content is wrong, 409 means it clashes with the current state, like no lockers left. These are common conventions, not strict law: merging 400 and 422 is fine if you\'re consistent and have your own error codes. For someone else\'s locker, 404 is often used instead of 403, so you don\'t reveal it exists.'],
  ],
  quiz: [
    { q: 'A customer wants to rent, but every locker is taken. What should you return?', a: ['200 with the message “no lockers left”', '409 with the error code lockers_full', '500 with an apology to the customer'], ok: 1, why: 'The request is valid but clashes with the current state, so 409 fits. The app reads the error code and offers another place (some use 422, just be consistent). With 200 the app thinks it worked. With 500 you\'re admitting a server fault, and the app retries for nothing.' },
    { q: 'The app sends a rental request and gets 503 with Retry-After: 30. What next?', a: ['Wait 30 seconds, resend with the same request code', 'Tell the customer to check the form and send again', 'Resend five times at once to grab a spot'], ok: 0, why: '503 is the server\'s problem. The request isn\'t wrong, so the customer has nothing to fix. A flood of retries makes recovery harder. The request code means that if it already went through, you won\'t rent two lockers.' },
    { q: 'The server fails while writing to the database. What should the error body contain?', a: ['The query and the failing code line, for the customer to report', 'Just the word “Error”, since the less you say the safer', 'A stable error code, plain words and a trace ID'], ok: 2, why: 'The trace ID lets the on-call team find the right log line without exposing internals. A database query is a map for bad guys. Just “Error” leaves both the app and support stuck.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CX = 3, DX = CX - 1.28;
    k.platform(11, 4.6, '#e9dcc0', Y);
    // Điện thoại lớn của khách, cả màn hình là một bảng chữ đổi màu
    const ph = k.build([[G.box(1.95, 3.25, .2, .18), C.dark, 0, 1.68, 0], [G.box(.5, .06, .02, .01), C.steel, 0, 3.17, .1]]); ph.position.set(-3.35, Y, -.6); ph.rotation.y = .2;
    const scr = k.sign('', 1.72, 2.86, { bg: C.white, size: .36 }); ph.add(scr); scr.position.set(0, 1.66, .115);
    // An và cái vali
    const an = k.person(C.pink, { hair: '#4b2f2a' }), bag = k.build([[G.box(.5, .42, .24, .06), C.orange, 0, .27, 0], [G.torus(.1, .025, Math.PI), C.woodDark, 0, .48, 0]]); bag.position.set(.44, 0, .1);
    const me = k.group(an, bag), HOME = [-4.75, 1.15];
    // Dãy tủ 3 x 2, ngăn 12 mở được
    const col = [-1.28, 0, 1.28], row = [.62, 1.66], parts = [[G.box(4.1, 2.35, 1, .08), C.white, 0, 1.17, 0], [G.box(1.1, .92, .04, .02), C.dark, col[0], row[0], .5]];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) if (r || c) parts.push([G.box(1.14, .94, .08, .04), C.sky, col[c], row[r], .5], [G.box(.07, .26, .06, .02), C.navy, col[c] + .4, row[r] - .05, .56]);
    parts.push([G.box(.3, .95, .5, .05), C.navy, -2.16, 1.6, .15], [G.box(.06, .5, .34, .02), '#1d2a26', -2.3, 1.6, .15]);
    const cab = k.build(parts); cab.position.set(CX, Y, -.7);
    const door = k.build([[G.box(1.14, .94, .08, .04), C.yellow, .57, 0, 0], [G.box(.07, .26, .06, .02), C.navy, .97, -.05, .06]]); cab.add(door); door.position.set(col[0] - .57, row[0], .53);
    const num = k.sign('12', .66, .5, { bg: 'none', fg: C.navy }); door.add(num); num.position.set(.42, .12, .045);
    const led = k.many(G.sph(.06, 10), 6, { glow: true }); cab.add(led.mesh);
    for (let i = 0; i < 6; i++) led.set(i, col[i % 3] + .4, row[i / 3 | 0] + .3, .58);
    // Ba đèn trên nóc
    const FAM = [['2xx\ndone', C.mint], ['4xx\nslip\'s fault', C.yellow], ['5xx\nmachine\'s fault', C.red]], sig = k.build([[G.box(4.1, 1.2, .5, .1), C.dark, 0, .6, 0]]); sig.position.set(CX, Y + 2.37, -.62);
    const pane = FAM.map(([t], i) => { const s = k.sign(t, 1.24, 1, { bg: '#4b5b55', fg: '#a9b8b0' }); sig.add(s); s.position.set(col[i], .6, .26); return s; });
    const dome = FAM.map((_, i) => { const m = k.mesh(G.dome(.26), '#6c7a74'); sig.add(m); m.position.set(col[i], 1.2, 0); return m; });
    const light = n => FAM.forEach(([t, c], i) => { const on = i === n; pane[i].set(t, on ? c : '#4b5b55', on ? C.navy : '#a9b8b0'); dome[i].material.color.set(on ? c : '#6c7a74'); dome[i].material.emissive.set(on ? c : '#000'); });
    // Tờ trả lời: đèn, mã cho máy, lời cho người
    const pap = k.build([[G.box(2.3, 2.16, .06, .04), C.paper, 0, 0, 0]]), REST = [-.82, 1.72, .35];
    const head = k.sign('', 2.12, .54, {}), code = k.sign('', 2.12, .42, {}), body = k.sign('', 2.2, .98, { bg: 'none', fg: C.navy }); pap.add(head, code, body);
    head.position.set(0, .74, .04); code.position.set(0, .22, .04); body.position.set(0, -.52, .04);
    // Phiếu của khách
    const slip = k.sign('', 1.5, .8, { bg: C.white, fg: C.navy }), go = k.path([[-2.4, 1.9, .1], [CX - 2.3, 1.75, -.45]], { lift: 1.1 }), pos = new k.THREE.Vector3();

    const WHY = {
      miss: { n: 422, i: 1, code: 'phone_missing', say: 'Missing phone\nnumber', slip: 'Rent locker\nPhone: ……' },
      full: { n: 409, i: 1, code: 'lockers_full', say: 'All full.\n4 at Stop 2', slip: 'Rent locker\nslip no. 7' },
      down: { n: 503, i: 2, code: 'unavailable', say: 'Machine error,\nnot your fault', slip: 'Rent locker\nslip no. 7' },
      many: { n: 429, i: 1, code: 'too_many', say: 'Too many calls,\nwait 3 s', slip: 'Rent locker\nslip no. 7' },
    };
    let mode = 'off', why = 'miss';
    k.explain(ph, 'Customer\'s app', () => mode === 'off' ? 'looks only at the light. Green means done, so it never reads the note.' : 'reads the light and error code to choose what to do next.', { y: 3.45 });
    k.explain(sig, 'Signal light', () => mode === 'off' ? 'shows green 200 even when something breaks, so the light means nothing.' : 'green means done, yellow means the customer must change something, red means the machine failed.', { y: 1.6 });
    const pl = k.explain(pap, 'The reply slip', () => mode === 'off' ? 'just says “Something went wrong”, so nobody knows what.' : 'has an error code for machines and a sentence for people.', { y: 1.18 });
    k.explain(cab, 'Lockers', 'take slips through the slot on the left and reply when done.', { x: .6, y: .02, z: 1.5 });
    k.tap(door, () => k.note('Locker 12: opens only when the rental really goes through.')); k.tap(me, () => k.note('An: only knows what the app says, and can\'t see the light.'));

    const stats = (l, c, a, t) => { k.stat('lamp', l, t); k.stat('code', c); k.stat('app', a, t); };
    const put = () => { me.position.set(HOME[0], Y, HOME[1]); me.rotation.y = .5; };
    const reset = () => {
      put(); light(-1); slip.visible = pap.visible = false; pl.show(false); door.rotation.y = 0; k.state(cab, null); cab.position.x = CX;
      scr.set('Rent\nlocker 12', C.white, C.navy); for (let i = 0; i < 6; i++) led.color(i, why === 'full' ? C.orange : C.mint); stats('…', '…', '…', '');
    };
    const send = async (txt, ms = 850) => { pap.visible = false; pl.show(false); light(-1); slip.set(txt); slip.visible = true; await k.tween(ms, t => { go.at(t, pos); slip.position.copy(pos); }); slip.visible = false; await k.wait(260); };
    const reply = async (n, i, c, say) => {
      light(i); head.set(String(n), FAM[i][1], C.navy); code.set(c || 'no code', C.dark, c ? '#bfe6d4' : '#8d9c95'); body.set(say);
      k.puff([CX + col[i], Y + 3.75, -.6], { color: FAM[i][1], n: 8 }); pap.visible = true; pap.position.set(CX - 2.4, 1.8, -.3); pap.scale.setScalar(.2);
      await k.move(pap, { x: REST[0], y: REST[1], z: REST[2], s: 1 }, 620, k.ease.out); pl.show(true);
    };
    const walk = () => { me.rotation.y = Math.PI / 2; return k.move(me, { x: DX - .1, z: .75 }, 1350); };
    const done = async txt => {
      await reply(201, 0, 'created', 'Locker 12\nis open'); scr.set('Done!\nLocker 12\nis open', C.mint, C.white); stats('201', 'created', 'Says done', 'good');
      await Promise.all([k.move(door, { ry: -1.9 }, 600), walk()]); me.rotation.y = Math.PI; k.puff([DX, 1.1, .2], { color: C.mint, n: 12 }); k.note(txt, 'good');
    };
    const count = async (from, txt) => { for (let s = from; s; s--) { scr.set(`${txt}
${s} s`, C.yellow, C.navy); await k.wait(620); } };

    const play = () => k.run(async () => {
      const w = WHY[why]; reset();
      if (why === 'many') { k.note('An gets impatient and taps send over and over.'); for (let i = 0; i < 9; i++) k.wait(i * 90).then(() => k.send(go, { color: C.white, speed: 5, size: .12 })); } else k.note({ miss: 'An sends the slip but forgot the phone number.', full: 'An sends the slip, but every locker is full.', down: 'An sends a correct slip, but the locker\'s machine is broken.' }[why]);
      scr.set('Sending…', C.white, C.navy); await send(w.slip);
      const smoke = async () => { k.state(cab, 'hot'); k.puff([CX, 1.6, .1], { color: [C.steel, C.white], n: 14, g: -.6, up: .8, size: .16, life: 1.2, grow: true }); await k.shake(cab, 420, .06); k.state(cab, null); };
      if (why === 'down') await smoke();
      if (mode === 'off') {
        await reply(200, 0, '', 'Error'); scr.set('Done!\nGo to\nlocker 12', C.mint, C.white); stats('200', 'none', 'Says done', 'bad'); k.note('It failed, yet the light is green 200. The app thinks it\'s done and sends An over.', 'bad');
        await k.wait(1100); await walk(); me.rotation.y = Math.PI; await k.shake(door, 650, .05); k.puff([DX, 1, .3], { color: C.red, n: 10 });
        k.note({ miss: 'The door won\'t open. Nobody knows it\'s the missing phone number.', full: 'The door won\'t open. Nobody told An every locker is full.', down: 'The door won\'t open. The app doesn\'t know to retry.', many: 'The door won\'t open. The app doesn\'t know it has to wait.' }[why], 'bad'); return;
      }
      await reply(w.n, w.i, w.code, w.say);
      if (why === 'miss') {
        stats(w.n, w.code, 'Asks to fix', 'warn'); scr.set('Please add\nyour phone\nnumber', C.yellow, C.navy); k.note('Yellow 422: the slip is wrong. The app points to the missing box.'); await k.wait(1700);
        await k.hop(me, { y: Y }, .25, 350); scr.set('Phone:\n0901…', C.white, C.navy); k.note('An fills it in and sends again.'); await k.wait(450); await send('Rent locker\nPhone: 0901…'); await done('Fix the right box, resend, done. No guessing.');
      } else if (why === 'full') {
        stats(w.n, w.code, 'Offers another', 'warn'); k.note('Yellow 409: all full. Resending the same slip won\'t help.'); scr.set('No lockers\nleft', C.yellow, C.navy); await k.wait(1800);
        scr.set('Stop 2 has\n4 free\nGo there?', C.sky, C.navy); await k.hop(me, { y: Y }, .25, 350); k.note('The app reads lockers_full and sends An to Stop 2.', 'good');
      } else if (why === 'many') {
        stats(w.n, w.code, 'Wait 3 s', 'warn'); k.note('Yellow 429: too many calls. The app disables the button for exactly 3 seconds.'); await count(3, 'Waits'); scr.set('Sending…', C.white, C.navy); await send(w.slip); await done('Wait is over. Sending once is enough.');
      } else {
        stats(w.n, w.code, 'Retries', 'warn'); k.note('Red 503: the machine failed. Wait 1 second, then retry.'); await count(1, 'Try later'); await k.wait(300); await send(w.slip, 600); await smoke(); await reply(w.n, w.i, w.code, w.say);
        k.note('Still red. This time wait longer: 2 seconds.'); await count(2, 'Try later'); await send(w.slip, 600); await done('The machine recovers. An doesn\'t have to do a thing.');
      }
    });
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.95, 0], box: [10.6, 3.9, 3.4], az: .1, pol: 1.2, tall: { box: [10.7, 3.9, 2.4], az: .06, pol: 1.2 } },
      stats: [['lamp', 'Signal light'], ['code', 'Code for machines'], ['app', 'App\'s move']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Always green'], ['on', 'Right colors']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Send slip', main: true },
        { type: 'seg', id: 'why', label: 'What happens', options: [['miss', 'Missing field'], ['full', 'All full'], ['down', 'Machine down'], ['many', 'Too many']], value: 'miss' },
      ],
      hello: 'An missed a box on the slip. Press “Send slip” and watch the light.',
      on(id, v) {
        if (id === 'go') return play();
        if (id === 'mode') mode = v; else why = v;
        k.run(async () => reset());
        k.note(id === 'mode' ? (v === 'on' ? 'Now each kind of problem has its own light. Send the slip again.' : 'Everything turns green. Send a slip and see what the app makes of it.') : { miss: 'The slip is missing a phone number.', full: 'Every locker is full (orange dots).', down: 'The slip is fine, but the locker\'s machine is broken.', many: 'An keeps tapping send and goes over the limit.' }[v]);
      },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
