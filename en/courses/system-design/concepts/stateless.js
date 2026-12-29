import { counter } from './load-balancer.js';

const N = ['A', 'B', 'C'];
export default {
  real: 'Claim ticket',
  map: [['A counter that knows your face', 'Session in server RAM'], ['Another counter doesn\'t know you', 'Asked to log in again'], ['Shared filing cabinet', 'Session store (Redis)'], ['The number in your hand', 'Session ID in cookie']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You leave your bag at counter one, and the clerk remembers your face. At counter two nobody knows you. So give out numbered tickets that any counter can look up in a shared book.',
  kid: ['Why not always send me back to counter one?',
    ['You can, but when counter one closes, nobody knows who you are.', '“So write it in the shared book to be safe!”'],
    ['Sticky sessions work, but a dead node loses the session and load gets uneven.', '“What\'s a ses-sion?” Correct, but Na only hears the name. A story about a clerk remembering faces is clearer.'],
    ['You can\'t, because each counter serves each person exactly once and no more.', '“So I can\'t leave my bag tomorrow?” No. Other counters just don\'t know what counter one remembers.']],
  gaps: [
    ['What\'s written on the ticket?', 'Just a long number that\'s hard to guess. Your details are in the shared book.', 'Pick “Shared store”, then press “Send request”.'],
    ['What if a counter closes midway?', 'Hand your ticket to another counter, and they find you in the shared book.', 'Pick “Shared store”, then press “Stop / start server”.'],
    ['What if the shared book gets lost?', 'Everyone starts over. So the shared book needs a spare copy too.'],
  ],
  when: ['You have 2 or more servers', 'You want to add, remove or replace servers anytime', 'Before turning on autoscaling'],
  cost: ['Each request adds one store lookup, ~1 ms', 'If the shared store goes down, everyone is logged out', 'With JWT it\'s hard to end a session instantly'],
  numbers: [['One Redis lookup', '~0.5–1 ms'], ['A heavy session', '~1 KB']],
  say: 'I keep servers stateless: sessions live in Redis and the client only holds a session ID in a cookie. So the load balancer can send users to any server.',
  deep: [
    ['What\'s a sticky session, and should you use it?', 'The load balancer always sends a user back to the same server. It\'s quick to set up, but if that server goes down its sessions are lost, and the load gets lopsided. Use it only as a stopgap.'],
    ['Session in Redis or JWT?', 'JWT carries its own info, so no lookup, good for many services. The catch: hard to revoke. Usually a short-lived JWT plus a refresh token.'],
    ['Besides sessions, what makes a server stateful?', 'File uploads, RAM caches, cron, WebSockets. Move files to object storage, caches to Redis, cron to a shared scheduler. WebSockets stay on one server, with Redis noting who\'s where.'],
  ],
  quiz: [
    { q: 'After adding a second server, users get logged out at random. Why?', a: ['Sessions live in each server\'s RAM', 'The new server is weaker', 'The users\' cookies are too long'], ok: 0, why: 'Requests hit a server that never met the user, so they look logged out. Move sessions to a shared store.' },
    { q: 'A user uploads a profile photo to server A\'s disk. What happens when they land on server B next time?', a: ['The photo shows as usual', 'It breaks, B doesn\'t have the file', 'The photo shows, but blurrier'], ok: 1, why: 'Files on disk are server state too. Put photos in object storage so any server can get them.' },
    { q: 'You must lock a hacked account now. Which works right away?', a: ['A JWT valid for 30 days', 'Changing the login page logo', 'Deleting the session in Redis'], ok: 2, why: 'Delete the session from the store and the next request is refused. An issued JWT keeps working until it expires.' },
  ],

  demo(k) {
    const { G, C } = k, X = [-3.5, 0, 3.5], colors = [C.pink, C.sky, C.mint];
    k.platform(11.4, 6.6, '#f6ead3', .14).position.z = -.55;
    const Q = X.map((x, i) => { const c = counter(k, colors[i]); c.g.position.set(x, .14, -.2); return c; });
    // Sổ riêng của từng quầy
    const book = X.map(x => { const s = k.sign('', 1.02, .42); s.position.set(x, .6, .2); return s; });
    // Tủ session chung phía sau
    const cp = [[G.box(2.3, 1.9, .8, .06), C.red, 0, .95, 0], [G.box(2.45, .1, .95, .04), C.white, 0, 1.95, 0]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cp.push([G.box(.46, .46, .05, .02), '#fff1cf', -.81 + c * .54, .4 + r * .56, .41], [G.sph(.035, 8), C.dark, -.81 + c * .54, .34 + r * .56, .45]);
    cp.push([G.cone(.2, .5, 4), C.yellow, 0, 2.3, 0], [G.cone(.2, .5, 4), C.yellow, .08, 2.18, 0, { rz: Math.PI }]);
    const store = k.build(cp); store.position.set(0, .14, -2.75);
    const cell = k.mesh(G.box(.46, .46, .07, .02), C.yellow, { emissive: C.yellow, glow: .8 }); cell.position.set(-.27, 1.1, -2.31); cell.visible = false;
    const wire = X.map(x => k.path([[x, .28, -.95], [x * .5, .28, -1.9], [Math.sign(x) * .6, .5, -2.3]].filter((p, i) => x || i !== 1)));
    const pipes = wire.map(w => k.pipe(w, { r: .05 }));
    const me = k.person(C.yellow, { hair: '#6b3a2a' }), tag = k.sign('Ticket 27', .8, .34, { bg: C.yellow, fg: C.navy }); tag.renderOrder = 5;
    const ml = k.explain(me, 'Customer (client)', 'holds ticket 27, the session ID in a cookie. Sends it with every request.', { y: 1.4 }); ml.text('Logged in');
    const sl = k.explain(store, 'Shared session cabinet', () => mode === 'local' ? 'none yet, each counter keeps its own book.' : 'all counters use one cabinet, so everyone knows you.', { y: 2.95 });
    const ql = Q.map((c, i) => k.explain(c.g, 'Server ' + N[i], () => dead === i ? 'is off.' : mode === 'shared' ? 'remembers nothing, asks the shared cabinet when needed.' : home === i ? 'remembers ticket 27 in its own book.' : 'has never seen ticket 27.', { y: 2.86 }));
    let mode = 'local', cur = 0, home = 0, dead = -1, again = 0, ok = 0;
    const paint = () => {
      const shared = mode === 'shared';
      book.forEach((b, i) => b.set(dead === i ? 'off' : shared ? 'doesn\'t know' : home === i ? 'Knows: ticket 27' : 'Empty book', dead === i ? C.steel : !shared && home === i ? C.yellow : C.white, dead === i ? '#fff' : C.navy));
      k.stat('at', dead === cur ? 'off' : N[cur]); k.stat('ok', ok, ok ? 'good' : ''); k.stat('again', again + ' ×', again ? 'bad' : 'good');
      cell.visible = shared; pipes.forEach(p => { p.visible = shared; }); k.state(store, shared ? null : 'ghost'); sl.text(shared ? 'Shared session cabinet' : 'No shared cabinet yet').cls(shared ? 'yel' : 'off');
    };
    const front = i => ({ x: X[i], z: 2.15 });
    const settle = () => { me.position.set(X[cur], .14, 2.15); me.rotation.y = Math.PI; paint(); };
    const ask = () => k.run(async () => {
      settle(); let to = (cur + 1) % 3; if (to === dead) to = (to + 1) % 3; cur = to;
      ml.text('Show my orders').cls(''); me.rotation.y = X[to] > me.position.x ? Math.PI / 2 : -Math.PI / 2; k.note(`The load balancer sends the customer to server ${N[to]}.`);
      await k.move(me, front(to), 380 + Math.abs(X[to] - me.position.x) * 90); me.rotation.y = Math.PI; paint(); const who = Q[to].who;
      if (mode === 'shared') {
        k.note(`Server ${N[to]} takes ticket 27 and asks the shared cabinet…`); await k.send(wire[to], { color: C.yellow, speed: 5, size: .15 }); await k.tween(260, t => cell.scale.setScalar(1 + Math.sin(t * Math.PI) * .5)); await k.send(wire[to], { color: C.mint, speed: 5, size: .15, rev: true });
        ok++; paint(); ml.text('Here\'s my order').cls('good'); k.puff([X[to], 1.6, .4], { n: 10, color: [C.mint, C.yellow] }); return k.note(`Server ${N[to]} never met this customer, yet serves them right away.`, 'good');
      }
      await k.wait(250);
      if (home === to) { ok++; paint(); ml.text('This counter knows me').cls('good'); return k.note(`Lucky, server ${N[to]} is the one holding the session.`, 'good'); }
      ml.text('Who are you?').cls('hot'); Q[to].light(C.red); k.puff([X[to], 1.7, .4], { n: 10, color: C.red }); await k.tween(420, t => { who.rotation.y = Math.sin(t * 18) * .4; }, k.ease.lin); who.rotation.y = 0; Q[to].light(C.mint);
      again++; home = to; paint(); ml.text('Log in again').cls('hot'); k.note(`Server ${N[to]} has no session for this customer. Log in again.`, 'bad');
    });
    const kill = () => k.run(async () => {
      if (dead >= 0) { Q[dead].down(false); ql[dead].text('Server ' + N[dead]).cls(''); dead = -1; settle(); return k.note('The server\'s back on.'); }
      const i = mode === 'local' && home >= 0 ? home : cur; dead = i; Q[i].down(true); ql[i].text('Server ' + N[i] + ' off').cls('hot'); k.puff([X[i], 1.6, 0], { n: 16, color: [C.steel, C.red], up: 2 });
      if (mode === 'local') { home = -1; settle(); ml.text('Session lost').cls('hot'); k.note(`Server ${N[i]} went off, and the sessions in its RAM went with it.`, 'bad'); } else { settle(); ml.text('Still logged in').cls('good'); k.note('No session lost when a server goes off, since sessions live in the shared cabinet.', 'good'); }
    });
    const setMode = m => { if (dead >= 0) { Q[dead].down(false); ql[dead].text('Server ' + N[dead]).cls(''); } mode = m; cur = home = 0; dead = -1; again = ok = 0; ml.text('Logged in').cls('good'); k.run(async () => settle()); };
    setMode('local');
    return {
      fit: { center: [0, 1.4, -.4], box: [11, 3.2, 6], az: .14, pol: .98, tall: { az: .08, pol: .92 } },
      stats: [['at', 'On server'], ['ok', 'Served'], ['again', 'Log-ins again']],
      controls: [
        { type: 'seg', id: 'mode', options: [['local', 'Server memory'], ['shared', 'Shared store']], value: 'local' },
        { type: 'btn', id: 'ask', label: 'Send request', main: true },
        { type: 'btn', id: 'kill', label: 'Stop / start server' },
      ],
      hello: 'You just logged in on server A. Send a few more requests.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'shared' ? 'Sessions moved to the shared cabinet. Send a request again.' : 'Each server keeps sessions in its own RAM.'); } if (id === 'ask') ask(); if (id === 'kill') kill(); },
      tick(dt, t) { tag.position.set(me.position.x + .62, .62 + Math.sin(t * 3) * .02, me.position.z + .1); },
    };
  },
};
