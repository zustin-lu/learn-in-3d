export default {
  real: 'Tea shop',
  map: [['A customer ordering', 'Client (browser, app)'], ['Order slip', 'Request'], ['Tea counter', 'Server'], ['Tea served', 'Response']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Your phone is the customer, and all it knows is how to order. Far away, a counter takes the slip, makes the drink and hands it back. No counter, no tea, however much you order.',
  kid: ['Why doesn\'t the phone just make it itself instead of asking somewhere else?',
    ['Because orders and prices need to live in one place, so everyone sees the same copy.', '“If it\'s in one place, nobody can change their own!”'],
    ['Because the client sends a request to the server, which processes it and returns a response.', '“What\'s a re-quest?” This is correct, but it\'s only names. Na hasn\'t learned anything new.'],
    ['Because the phone is too weak to work out the price of one glass of iced tea.', '“But it can play games!” The phone can easily do the math. What matters is that everyone reads one book.']],
  gaps: [
    ['What if lots of people order at once?', 'The counter can only make so many at a time. When it\'s packed, the people at the back have to wait.', 'Press “3 customers order”.'],
    ['Can a customer write “one cent” as the price on the slip?', 'They can, so the counter doesn\'t trust it. It always looks up the price in its own book.'],
    ['Does it take longer for customers far away?', 'Yes. The slip travels to the counter and the tea travels back, so the longer the road, the longer it takes.', 'Drag “Customer location” farther away, then press “Order”.'],
  ],
  when: ['Many users share one source of data', 'Rules and data must live where users can\'t change them', 'Almost every website and app starts here'],
  cost: ['If the server is down, nobody can use it', 'Every request takes a round trip over the network', 'The more users, the stronger the server must be'],
  numbers: [['Round trip within a city', '~5 ms'], ['Round trip halfway around the world', '~200 ms']],
  say: 'The client sends a request over HTTPS. The server checks permissions, processes it and returns JSON. Business rules live on the server because anyone can change the client.',
  deep: [
    ['You type a web address and press Enter. What happens?', 'DNS gives the IP, a TCP connection opens, TLS shakes hands, the HTTP request goes out, the server returns HTML, and the browser draws it and loads CSS, JS and images.'],
    ['Why not check data on the client, to be quick?', 'Check on the client to warn users early, but the server must check again. Anyone can call the API directly, without your screen.'],
    ['How are 4xx codes different from 5xx?', '4xx means the request is wrong, like 401, 404, 429. 5xx means the server failed. Only auto-retry temporary errors like 502, 503, 504, and 429 after a wait.'],
  ],
  quiz: [
    { q: 'Prices sit in the page\'s JS and the server trusts the price the client sends. Is that a problem?', a: ['No, the JS runs inside the browser', 'Users can change the price to 0', 'Only when the user\'s network is slow'], ok: 1, why: 'Anything on the client can be edited. The client sends only the item ID, and the server looks up the price.' },
    { q: 'The server takes 10 ms, but users in Europe still wait ~250 ms. Why?', a: ['The round trip is too long', 'The server needs a lot more CPU', 'The users\' browsers are outdated'], ok: 0, why: 'Signals going halfway around the world already take about 200 ms. To be faster, put a server or CDN near users.' },
    { q: 'An API returns a 404. What should the client do?', a: ['Keep calling until it works', 'Switch to another server now', 'Say not found, don\'t retry'], ok: 2, why: '404 means the thing isn\'t there. Retrying won\'t change that, it only adds load on the server.' },
  ],

  demo(k) {
    const { G, C } = k, X = 2.5, DIST = [{ x: -.9, ms: 5, fly: 420, t: 'same street' }, { x: -2.5, ms: 40, fly: 750, t: 'another province' }, { x: -4.1, ms: 200, fly: 1300, t: 'across the world' }];
    k.platform(11.4, 6.2, '#f3dfe6', .14);
    // Quầy trà mở phía trước
    const p = [[G.box(3.7, 2.7, .14, .04), C.white, X, 1.48, -1.75], [G.box(3.7, .1, 2.4, .04), '#ffd9e4', X, .18, -.6], [G.box(3.2, .86, .62, .05), C.pink, X, .57, .3], [G.box(3.4, .1, .84, .04), C.wood, X, 1.04, .3], [G.box(.12, 2.7, .12, .03), C.white, X - 1.72, 1.48, .5], [G.box(.12, 2.7, .12, .03), C.white, X + 1.72, 1.48, .5],
      [G.box(2.4, .08, .3, .02), C.wood, X + .3, 1.5, -1.52], [G.cyl(.24, .24, .62, 22), C.gray, X + 1.15, 1.4, .24, { f: 'metal' }], [G.dome(.24), C.gray, X + 1.15, 1.71, .24, { f: 'metal' }], [G.box(.07, .07, .2, .02), C.dark, X + 1.15, 1.26, .52], [G.cyl(.09, .09, .05, 14), C.dark, X + 1.15, 1.97, .24]];
    for (let i = 0; i < 11; i++) p.push([G.box(.35, .06, 1, .02), i % 2 ? '#ffffff' : C.pink, X - 1.75 + i * .35, 2.86, .62, { rx: .32 }]);
    for (let i = 0; i < 6; i++) p.push([G.cyl(.11, .08, .26, 16), ['#ffe1c2', '#cdeccb', '#ffd0dc'][i % 3], X - .7 + i * .38, 1.67, -1.5]);
    const stall = k.group(k.build(p)); stall.position.x = X; stall.children[0].position.x = -X;
    const menu = k.sign('Menu\nPeach tea $3', 1.4, .62, { bg: C.navy, fg: '#fff' }); menu.position.set(X + .2, 2.22, -1.66);
    const closed = k.sign('Closed', 1.5, .5, { bg: C.red, fg: '#fff' }); closed.position.set(X, 1.75, .56);
    const maid = k.person(C.mint, { hat: 'cap', hatColor: C.pink }); maid.position.set(X, .5, -.62);
    const cust = [C.blue, C.yellow, C.purple].map((c, i) => { const m = k.person(c, { hair: ['#2b2233', '#6b3a2a', '#40322b'][i] }); m.rotation.y = 1.15; return m; });
    const spot = i => [DIST[d].x - (i === 1 ? .75 : 0), .14, .9 + (i - 1) * 1.25];
    const slips = cust.map(() => k.build(() => [[G.box(.46, .6, .03, .02), C.paper, 0, 0, 0], [G.box(.32, .05, .01, .004), C.navy, 0, .16, .02], [G.box(.24, .04, .01, .004), C.steel, -.04, .02, .02], [G.box(.28, .04, .01, .004), C.steel, -.02, -.1, .02]], 'slip'));
    const cups = cust.map(() => k.build(() => { const q = [[G.cyl(.17, .12, .4, 20), '#ffcf9a', 0, .2, 0], [G.cyl(.185, .185, .04, 20), '#ffffff', 0, .42, 0], [G.cyl(.022, .022, .34, 8), C.red, .04, .58, 0, { rz: -.14 }]]; for (let i = 0; i < 6; i++) q.push([G.sph(.035, 8), '#3b2320', Math.cos(i) * .12, .06 + (i % 2) * .06, Math.sin(i) * .12]); return q; }, 'cup'));
    let mode = 'off', d = 1, sent = 0, got = 0;
    k.explain(stall, 'Tea counter (server)', () => mode === 'off' ? 'closed, nobody takes orders.' : 'takes orders, follows the recipe, serves drinks.', { y: 3.3 });
    k.explain(cust[0], 'Customer (client)', 'only knows how to order, not what happens behind the counter.', { y: 1.5 });
    const says = (o, t) => k.tap(o, () => k.note(t));
    [cust[1], cust[2]].forEach(m => says(m, 'Customer (client): the browser or app on the user\'s device.'));
    slips.forEach(s => says(s, 'Order slip (request): what the customer wants, written in a form the counter can read.')); cups.forEach(c => says(c, 'Cup of tea (response): what the server returns, such as a web page.'));
    const place = () => cust.forEach((m, i) => m.position.set(...spot(i)));
    const reset = () => { place(); slips.forEach(s => { s.visible = false; }); cups.forEach(c => { c.visible = false; }); maid.rotation.z = 0; maid.position.x = X; };
    const show = () => { k.stat('sent', sent); k.stat('got', got, got && got === sent ? 'good' : sent && mode === 'off' ? 'bad' : ''); };
    const desk = i => ({ x: X - 1 + i * .55, y: 1.42, z: .3 });
    const order = async (i, turn) => {
      const s = slips[i], c = cups[i], m = cust[i]; s.visible = true; s.position.set(m.position.x + .2, 1.5, m.position.z); sent++; show();
      await k.hop(s, desk(i), .9, DIST[d].fly);
      if (mode === 'off') { await k.wait(1100); k.puff(s, { color: C.red, n: 10 }); await k.move(s, { y: .3, z: 1.2, rx: -1.2 }, 450, k.ease.in); return; }
      await turn; k.note('The server reads the request, handles it and prepares a response.');
      await k.move(maid, { x: X - 1 + i * .55 }, 220); await k.tween(620, t => { maid.rotation.z = Math.sin(t * 26) * .13; }, k.ease.lin); maid.rotation.z = 0; s.visible = false;
      c.visible = true; c.position.set(X - 1 + i * .55, 1.09, .3); k.pop(c); k.puff([X - 1 + i * .55, 1.5, .3], { n: 6, color: C.mint, size: .06 });
      return async () => { await k.wait(180); await k.hop(c, { x: m.position.x + .3, y: .75, z: m.position.z + .2 }, 1, DIST[d].fly); got++; show(); k.puff([m.position.x, 1.3, m.position.z], { n: 8, color: [C.yellow, C.mint] }); };
    };
    const ask = n => k.run(async () => {
      reset(); sent = got = 0; show(); k.stat('ms', '…'); k.note(n > 1 ? 'Three customers order at once, and one counter has to take them in turn.' : 'The customer sends an order slip (request) to the counter.');
      let turn = Promise.resolve(); const all = [];
      for (let i = 0; i < n; i++) { const j = n === 1 ? 1 : i, made = order(j, turn); turn = made; all.push(made.then(f => f && f())); }
      await Promise.all(all);
      if (mode === 'off') { k.stat('ms', 'timeout', 'bad'); k.note('No server: the order just sits there, unanswered. The user sees a blank page.', 'bad'); } else {
        const ms = DIST[d].ms + 20 * n; k.stat('ms', '~' + ms + ' ms', ms > 150 ? 'warn' : 'good');
        k.note(n > 1 ? 'One counter still copes, but later customers have to wait for the ones ahead of them. Remember this.' : DIST[d].ms > 100 ? 'Making it takes 20 ms, but the trip takes ~200 ms. Far means slow.' : 'Send a request, get a response. Every website works this way.', 'good');
      }
    });
    const setMode = m => { mode = m; closed.visible = m === 'off'; maid.visible = m === 'on'; k.stage.shadowFrames = 2; };
    reset(); setMode('off');
    return {
      fit: { center: [-.1, 1.5, -.1], box: [11.6, 3.4, 5.4], az: -.24, pol: 1.08, tall: { az: -.2, pol: 1 } },
      stats: [['sent', 'Requests sent'], ['got', 'Responses back'], ['ms', 'Wait time']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'No server'], ['on', 'With server']], value: 'off' },
        { type: 'btn', id: 'one', label: 'Order', main: true },
        { type: 'btn', id: 'three', label: '3 customers order' },
        { type: 'range', id: 'd', label: 'Customer location', min: 0, max: 2, value: 1, format: v => DIST[v].t },
      ],
      hello: 'Press “Order” while nobody\'s at the counter.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.run(async () => { reset(); sent = got = 0; show(); k.stat('ms', '–'); if (v === 'on') { k.pop(maid); k.note('Someone\'s at the counter now. Order again.', 'good'); } else k.note('The counter is empty. Order now and nobody answers.'); }); }
        if (id === 'one') ask(1); if (id === 'three') ask(3);
        if (id === 'd') { d = v; k.run(async () => { slips.concat(cups).forEach(o => { o.visible = false; }); cust.forEach((m, i) => k.move(m, { x: spot(i)[0] }, 500)); k.stat('ms', '~' + (DIST[v].ms + 20) + ' ms'); k.note(`Customer location: ${DIST[v].t}. The trip alone takes ~${DIST[v].ms} ms.`); }); }
      },
      tick(dt, t) { for (let i = 0; i < 3; i++) cust[i].children[0].position.y = Math.abs(Math.sin(t * 2 + i)) * .02; },
    };
  },
};
