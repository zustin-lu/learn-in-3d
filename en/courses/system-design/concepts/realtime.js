// Realtime: hỏi hoài (polling), hỏi rồi chờ (long polling), hoặc mở sẵn đường ống (WebSocket).
export default {
  real: 'Waiting for mail',
  map: [['Running over to ask “any mail?”', 'Polling'], ['Waiting there until mail comes', 'Long polling'], ['A mail tube straight to your house', 'WebSocket'], ['A one-way loudspeaker', 'Server-Sent Events (SSE)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You\'re waiting for mail. Running to the post office every five minutes tires your legs. So they run a tube to your house, and mail drops down as soon as it arrives.',
  kid: ['Can we run a tube to every house?',
    ['Yes, but someone has to hold each tube all day, even with no mail.', '“So houses with little mail don\'t need one!”'],
    ['Yes, but each websocket is a connection to keep open, which eats server RAM.', '“What\'s a web-socket?” Correct, but Na can\'t see the cost. Talk about the person holding the tube.'],
    ['Yes, once it\'s connected it costs nothing, even for millions of houses.', '“Who watches millions of tubes?” Exactly, every tube needs someone watching it.']],
  gaps: [
    ['What\'s wrong with running over to ask again and again?', 'Most answers are “nothing yet”. Effort wasted on both sides, and news still comes late.', 'Pick “Polling”, watch a few rounds, then press “New mail”.'],
    ['What if the tube breaks?', 'Reconnect, then ask “anything since it broke?” so no mail is missed.'],
    ['What if you only need to hear news, not send any?', 'Then a one-way loudspeaker is enough, simpler than a two-way tube.'],
  ],
  when: ['Chat, games, both sides sending: WebSocket', 'Notifications, price boards, delivery tracking (one-way): SSE', 'Changes every few minutes: polling is enough'],
  cost: ['Each user holds a connection, using server RAM', 'You must know which server each user is on', 'After a drop you must reconnect and resend messages'],
  numbers: [['Connections per server', '~50–100 thousand'], ['Message delay', '~50–100 ms'], ['Keepalive ping interval', '~30 seconds']],
  say: 'Chat needs both directions, so I use WebSocket. Each gateway holds about 50,000 connections, Redis stores who\'s on which server, and messages cross servers via pub/sub.',
  deep: [
    ['WebSocket or SSE?', 'SSE runs on HTTP, one way from the server, reconnects itself, and is simple. WebSocket is two-way. If you only push down, SSE is enough.'],
    ['A is on server 1, B on server 7. How does a message reach B?', 'Server 1 saves it, finds in Redis that B is on server 7, and sends it by pub/sub or a queue. Server 7 pushes it down B\'s tube.'],
    ['What if a user is offline for 2 minutes?', 'Messages stay in the database. On reconnect, the client sends the last message number it got, and the server sends what\'s missing.'],
  ],
  quiz: [
    { q: '1 million users poll every 5 seconds. How many requests hit the server?', a: ['~200 thousand a second', '~5 thousand a second', '~1 million a minute'], ok: 0, why: '1 million divided by 5 seconds is 200,000 a second, and most answers are “nothing yet”.' },
    { q: 'A page shows export progress, only the server reports. What\'s simplest?', a: ['SSE (Server-Sent Events)', 'A two-way WebSocket', 'Polling every 100 ms'], ok: 0, why: 'One-way, over plain HTTP, and the browser reconnects itself. No WebSocket needed.' },
    { q: 'You redeploy the chat server and 50,000 users drop at once. What\'s the biggest worry?', a: ['Old messages in the database get wiped', 'Everyone reconnects at once and crashes it', 'Users have to sign up again from scratch'], ok: 1, why: 'Have clients wait a random moment before reconnecting, and drain them gradually during deploys.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14;
    k.platform(11.4, 5.6, '#f6ead0', .14);
    k.build([[G.box(6, .03, 1.2, .01), '#e0c08c', 0, Y + .015, .9]]);
    const house = k.build([[G.box(2.2, 1.5, 1.8, .06), '#fff3dc', 0, .75, 0], [G.cone(1.85, 1.1, 4), C.red, 0, 2.02, 0, { ry: Math.PI / 4 }], [G.box(.5, .95, .06, .03), C.woodDark, .35, .48, .92], [G.sph(.035, 8), C.yellow, .52, .48, .97], [G.box(.55, .5, .05, .02), '#ffe9a8', -.5, .85, .91, { f: 'glow' }], [G.box(.3, .6, .3, .03), C.steel, .6, 2.15, -.3]]);
    house.position.set(-4.1, Y, -.9);
    const post = k.build([[G.box(2.6, 1.9, 1.7, .06), '#ffffff', 0, .95, 0], [G.box(2.8, .2, 1.9, .05), C.yellow, 0, 1.98, 0], [G.box(1.6, .5, .06, .03), C.navy, 0, 1.5, .87], [G.box(1.5, .5, .06, .03), '#5f8f78', 0, .95, .86], [G.box(1.7, .1, .4, .03), C.wood, 0, .66, 1], [G.box(.62, .38, .06, .03), C.yellow, 0, 2.36, .3], [G.cone(.3, .02, 3), C.red, 0, 2.42, .34, { rx: Math.PI / 2, ry: Math.PI, sz: .6 }]]);
    post.position.set(4, Y, -.9); const plate = k.sign('POST OFFICE', 1.5, .42, { bg: 'none', fg: '#fff' }); plate.position.set(0, 1.5, .91); post.add(plate);
    k.explain(house, 'Your house', 'your phone with the app open, waiting for messages.', { y: 2.8 }); k.explain(post, 'Post office', () => ({ poll: 'answers only when asked, never tells on its own.', long: 'holds your question and answers when mail comes.', ws: 'drops mail into the tube as soon as it arrives.' })[mode], { y: 2.95 });
    const you = k.person(C.blue, { hair: '#7a4b2a' }), clerk = k.person(C.yellow, { hat: 'cap', hatColor: C.red }); clerk.position.set(2.75, Y, .5); clerk.rotation.y = -1.2; clerk.scale.setScalar(.95);
    const H = [-2.7, Y, .9], O = [1.75, Y, .9]; const say = k.label(you, '', { y: 1.5 }), ans = k.label(clerk, '', { y: -.1, z: .8 }).show(false);
    const letter = k.envelope(C.white); letter.visible = false;
    // Ống thư khí nén
    const tubeP = k.path([[3.3, 1.75, -.35], [2.4, 2.5, -.6], [0, 2.75, -.8], [-2.4, 2.5, -.6], [-3.3, 1.5, -.2]]), tube = k.mesh(new k.THREE.TubeGeometry(tubeP.curve, 60, .2, 14), C.sky, { opacity: .55, rough: .1 });
    const rings = k.build([-.0, .25, .5, .75, 1].map(t => { const v = tubeP.at(t, new k.THREE.Vector3()), d = tubeP.curve.getTangentAt(t); return [G.torus(.21, .045), C.yellow, v.x, v.y, v.z, { ry: Math.atan2(d.x, d.z), f: 'metal' }]; }));
    const tubeL = k.explain(k.group(tube, rings), 'Open tube', 'a WebSocket connection: open once, then both sides send anytime.', { y: 3.05, z: -.8 });

    let mode = 'poll', every = 3, waste = 0, got = 0, mail = 0;
    const count = () => { k.stat('waste', waste, waste > 2 ? 'bad' : mode === 'ws' ? 'good' : ''); };
    const deliver = () => { const s = k.time - mail; mail = 0; got++; k.stat('lag', s < 1.2 ? '< 1 second' : '~' + Math.round(s) + ' s', s < 1.6 ? 'good' : 'bad'); return s; };
    const go = async (x, ms) => { you.rotation.y = x > you.position.x ? Math.PI / 2 : -Math.PI / 2; await k.move(you, { x }, ms, k.ease.io); };
    const home = async () => { letter.visible = true; you.add(letter); letter.position.set(0, .35, .36); await go(H[0], 750); you.rotation.y = 0; const s = deliver(); say.text('Mail\'s here!').cls('good'); k.puff([H[0], 1.7, H[2]], { color: [C.mint, C.yellow], n: 14 }); await k.wait(900); letter.visible = false; return s; };
    const loop = () => k.run(async () => {
      you.position.set(...H); you.rotation.y = 0; you.rotation.z = 0; letter.visible = false; ans.show(false); tube.visible = rings.visible = mode === 'ws'; tubeL.show(mode === 'ws'); say.show(true); k.stat('conn', mode === 'poll' ? 'Open, then close' : 'Keep open', mode === 'ws' ? 'good' : ''); count();
      if (mode === 'ws') { say.text('Stay home and wait').cls(''); if (mail) await push(); return; }
      if (mode === 'poll') for (;;) {
        say.text('Any mail?').cls(''); await go(O[0], 750); await k.wait(150);
        if (mail) { ans.text('Here you go!').cls('good').show(true); await k.wait(350); ans.show(false); const s = await home(); k.note(`You don't know when mail arrives, so it waits for your next visit (~${Math.max(1, Math.round(s))} s).`, 'bad'); }
        else { ans.text('Not yet').cls('off').show(true); waste++; count(); say.text('Empty-handed again').cls('off'); await k.wait(350); ans.show(false); await go(H[0], 750); you.rotation.y = 0; }
        say.text(`Waiting ${every} s`).cls('off'); await k.wait(every * 1000);
      }
      for (;;) {
        say.text('Any mail?').cls(''); await go(O[0], 750); say.text('I\'ll wait here').cls('yel'); you.rotation.y = 1.4;
        while (!mail) await k.wait(120);
        ans.text('Here you go!').cls('good').show(true); await k.wait(250); ans.show(false); await home(); k.note('You get mail as soon as it comes, but then have to run back and ask again.');
      }
    });
    const push = async () => { ans.text('Drop in the tube').cls('good').show(true); await k.send(tubeP, { color: '#ffffff', size: .17, speed: 9 }); ans.show(false); deliver(); say.text('Mail\'s here!').cls('good'); k.puff([-3.2, 1.6, 0], { color: [C.mint, C.yellow], n: 16 }); k.note('Mail flies straight to your house right away, with no wasted asking.', 'good'); await k.wait(1300); say.text('Stay home and wait').cls(''); };
    const event = () => { if (!mail) mail = k.time; k.puff([4, 2.7, -.6], { color: C.yellow, n: 12 }); k.stat('lag', 'waiting…', 'warn'); k.note('New mail at the post office. How long until you know?'); if (mode === 'ws') k.run(push); };
    loop(); k.stat('lag', '–');

    return {
      fit: { center: [0, 1.4, 0], box: [11, 3.5, 5], az: .06, pol: 1.1, tall: { box: [10.8, 3.6, 4.4], az: 0, pol: 1.02 } },
      stats: [['waste', 'Wasted trips'], ['lag', 'News arrived after'], ['conn', 'Connection']],
      controls: [
        { type: 'seg', id: 'mode', options: [['poll', 'Polling'], ['long', 'Long polling'], ['ws', 'WebSocket']], value: 'poll' },
        { type: 'btn', id: 'mail', label: 'New mail', main: true },
        { type: 'range', id: 'every', label: 'Pause', min: 1, max: 8, value: 3, format: v => v + ' s' },
      ],
      hello: 'Watch wasted trips pile up, then press “New mail”.',
      on(id, v) { if (id === 'mode') { mode = v; waste = 0; mail = 0; k.stat('lag', '–'); loop(); k.note({ poll: 'Running over every few seconds, even with nothing there.', long: 'Go ask, then wait there until mail comes.', ws: 'Connect the tube once. When mail arrives, the post office drops it right down.' }[v]); } if (id === 'every') every = v; if (id === 'mail') event(); },
      tick(dt, t) { you.children[0].position.y = Math.abs(Math.sin(t * 7)) * (Math.abs(you.position.x - H[0]) > .1 && Math.abs(you.position.x - O[0]) > .1 ? .07 : .01); },
    };
  },
};
