// Saga: đặt tour gồm 3 dịch vụ độc lập. Hỏng giữa chừng thì chạy bước hoàn tác theo thứ tự ngược.
const vnd = n => n.toLocaleString('en') + ' coins';

export default {
  real: 'Booking a trip',
  map: [['Ticket desk, hotel, car', 'Three services, three databases'], ['Travel agent', 'Orchestrator'], ['Done booking at each place', 'Local transaction'], ['Going back to each to cancel', 'Compensating action']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A trip means a flight, a room and a car from three places. No cars left? Go back and cancel the room, then the flight. Nobody loses money for nothing.',
  kid: ['Why not book all three in one go?',
    ['Because three places keep three books, and nobody can write in all three at once.', '“One clerk per place, none holds every book!”'],
    ['Because each service has its own database, so they can\'t share one transaction.', '“What\'s a ser-vice?” Correct, but Na can\'t picture it. Talk about three counters with three books.'],
    ['Because booking at once costs triple, so booking one by one is cheaper.', '“Why pricier?” It\'s not about price. Three places keep three separate books.']],
  gaps: [
    ['What if there\'s no car and you forget to cancel?', 'The flight and room stay booked, money\'s gone, and you still can\'t go.', 'Pick “No undo”, then press “Book trip”.'],
    ['In what order do you cancel?', 'In reverse: the last one done is undone first, like shoes off before socks.', 'Pick “With saga”, change “Fails at”, then press “Book trip”.'],
    ['What if a cancel fails too?', 'Keep trying until it works. So canceling twice must be the same as once.'],
  ],
  when: ['One job spans several services and databases', 'Every step has a way to reverse it', 'You can live with half-done for a few seconds'],
  cost: ['You must write an undo step for every step', 'Others may sometimes see the half-done state', 'Some things can\'t be undone, like a sent email'],
  numbers: [['Number of undo steps', '= steps completed'], ['Each step needs', 'idempotent']],
  say: 'An order passes three services with their own databases, so I use a saga. Each step commits locally and has an undo. If the car fails, cancel the hotel, then the flight.',
  deep: [
    ['Orchestration or choreography?', 'Orchestration: one service calls each step, easy to follow. Choreography: services react to each other\'s events, less coupled but hard to trace with many steps.'],
    ['Why not use two-phase commit?', '2PC locks data everywhere until all agree. One slow place makes everyone wait, and many outside APIs don\'t support it.'],
    ['What if the undo step fails too?', 'Retry until it works, so undo steps must be idempotent. If it keeps failing, send it to a dead letter queue for a person.'],
  ],
  quiz: [
    { q: 'Booking: flight done, hotel done, car fails. In what order does the saga undo?', a: ['Flight first, then hotel', 'Hotel first, then flight', 'Only cancel the car step'], ok: 1, why: 'Undo runs in reverse order. The car step never succeeded, so there\'s nothing to cancel.' },
    { q: 'Why must undo steps be idempotent?', a: ['Because they may be called many times', 'Because they run before other steps', 'Because they don\'t need a database'], ok: 0, why: 'On a flaky network the system retries. Refunding twice loses real money.' },
    { q: 'Two tables sit in one database. Do you need a saga?', a: ['Yes, you always need a saga', 'No, one transaction is enough', 'Yes, but only for writes'], ok: 1, why: 'In one database, ACID handles it all, far simpler and safer.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.6, 0, 3.6], NAME = ['Flight', 'Hotel', 'Car rental'], COST = [3, 2, 1];
    k.platform(11.4, 6.2, '#f6ead0', .14);
    k.build([[G.box(10.6, .03, 1.1, .01), '#b9ae9a', 0, Y + .015, 1.05], ...[-4.6, -3.1, -1.6, -.1, 1.4, 2.9, 4.4].map(x => [G.box(.6, .035, .07, .01), '#ffffff', x, Y + .02, 1.05])]);
    // Ba nơi đặt chỗ
    const plane = k.build([[G.cap(.34, 1.7), '#ffffff', 0, .98, 0, { rz: Math.PI / 2 }], [G.box(.62, .07, 2.5, .03), C.blue, .05, .9, 0], [G.box(.42, .06, 1, .03), C.blue, -1.02, 1.08, 0], [G.box(.42, .62, .07, .03), C.red, -1.06, 1.38, 0, { rz: .3 }], [G.box(.2, .16, .4, .04), C.navy, 1.02, 1.08, 0], [G.cyl(.13, .13, .4, 14), C.gray, .15, .72, .7, { rz: Math.PI / 2 }], [G.cyl(.13, .13, .4, 14), C.gray, .15, .72, -.7, { rz: Math.PI / 2 }], [G.cyl(.05, .05, .6, 8), C.steel, .7, .36, 0], [G.cyl(.05, .05, .6, 8), C.steel, -.3, .36, .3], [G.cyl(.05, .05, .6, 8), C.steel, -.3, .36, -.3], ...[-.6, -.3, 0, .3, .6].map(x => [G.box(.13, .13, .04, .03), C.navy, x, 1.06, .33])]);
    plane.position.set(X[0], Y, -1.25); plane.rotation.y = -.2;
    const hotel = [[G.box(2.1, 2.3, 1.3, .07), '#ffe0b0', 0, 1.15, 0], [G.box(2.24, .14, 1.44, .04), C.red, 0, 2.36, 0], [G.box(.5, .7, .06, .03), C.woodDark, 0, .36, .66], [G.box(1, .08, .5, .03), C.red, 0, .82, .82]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if (r) hotel.push([G.box(.3, .36, .05, .02), (r + c) % 3 ? '#fff3b8' : C.sky, -.72 + c * .48, .64 + r * .6, .65, { f: 'glow' }]);
    const hot = k.build(hotel); hot.position.set(X[1], Y, -1.35);
    const car = k.build([[G.box(1.9, .42, .9, .12), C.orange, 0, .46, 0], [G.box(1.1, .42, .78, .14), C.orange, -.08, .84, 0], [G.box(1.02, .28, .8, .04), C.dark, -.08, .86, 0], [G.box(.06, .12, .2, .02), '#fff6c8', .96, .5, .28, { f: 'glow' }], [G.box(.06, .12, .2, .02), '#fff6c8', .96, .5, -.28, { f: 'glow' }], ...[[-.6, .42], [.6, .42], [-.6, -.42], [.6, -.42]].flatMap(([x, z]) => [[G.cyl(.23, .23, .14, 20), C.dark, x, .23, z, { rx: Math.PI / 2 }], [G.cyl(.11, .11, .16, 12), C.gray, x, .23, z, { rx: Math.PI / 2 }]])]);
    car.position.set(X[2], Y, -1.1); car.rotation.y = -.35;
    const model = [plane, hot, car], tag = model.map((m, i) => k.explain(m, NAME[i], ['the ticket service, with its own database. Once issued, a ticket takes a separate call to cancel.', 'the room service. Once committed, the room is really held.', 'the car service. No cars means the whole trip fails.'][i], { y: [1.95, 2.85, 1.6][i] }));
    const pads = k.many(G.cyl(.52, .56, .06, 32), 3, { shadow: false }), bill = X.map((x, i) => { const s = k.sign('Not booked', 1.3, .4); s.position.set(x - 1.05, Y + .62, .22); return s; });
    X.forEach(x => k.build([[G.box(.07, .5, .05, .02), C.steel, 0, .25, 0], [G.box(1.38, .48, .05, .03), C.navy, 0, .62, -.03]], 'billpost').position.set(x - 1.05, Y, .2));
    const guide = k.person(C.yellow, { hat: 'cap', hatColor: C.blue }), home = [-4.2, Y, 1.8]; const say = k.explain(guide, 'Travel agent', 'orchestrator: remembers how far it got, so it can undo.', { x: .35, y: -.12, z: 1.25 });
    const coin = k.coin(.26); coin.visible = false;

    let saga = false, bad = 3, paid = 0;
    const money = (d, tone) => { paid += d; k.stat('paid', vnd(paid), tone || (paid ? 'warn' : '')); };
    const reset = () => { paid = 0; money(0); guide.position.set(...home); guide.rotation.set(0, 0, 0); coin.visible = false; say.text('Travel agent').cls(''); X.forEach((x, i) => { pads.set(i, x, Y + .03, 1.05).color(i, '#ffffff'); bill[i].set('Not booked'); k.state(model[i], null); }); k.stat('step', '0/3'); k.stat('st', 'Waiting'); };
    const walk = async x => { guide.rotation.y = x > guide.position.x ? Math.PI / 2 : -Math.PI / 2; await k.move(guide, { x, z: 1.05 }, 380 + Math.abs(x - guide.position.x) * 110); guide.rotation.y = Math.PI; };
    const pay = async (i, back) => { coin.visible = true; const a = [X[i], Y + 1, 1], b = [X[i] - 1.05, Y + .8, .1], [f, t] = back ? [b, a] : [a, b]; coin.position.set(...f); await k.hop(coin, { x: t[0], y: t[1], z: t[2] }, .7, 420); coin.visible = false; };
    const book = () => k.run(async () => {
      reset(); k.stat('st', 'Booking'); k.note(saga ? 'With saga: each finished step notes how to cancel it.' : 'Book the three places in turn. Each takes money as soon as it\'s done.');
      for (let i = 0; i < 3; i++) {
        await walk(X[i]);
        if (bad === i + 1) {
          k.state(model[i], 'hot'); pads.color(i, C.red); bill[i].set('Sold out!', C.red, '#fff'); k.shake(model[i], 600, .07); k.puff([X[i], 1.6, -.6], { color: [C.red, C.orange], n: 16 }); await k.wait(700);
          if (!i) { say.text('Stop here').cls(''); k.stat('st', 'Nothing lost', 'good'); k.note('It failed at step one, so there\'s nothing to undo.', 'good'); return; }
          if (!saga) { say.text('Where\'s my money?').cls('hot'); guide.rotation.y = 0; k.shake(guide); money(0, 'bad'); k.stat('st', 'Half done', 'bad'); k.note(`No trip, yet ${vnd(paid)} were taken. The data is stuck halfway.`, 'bad'); return; }
          k.note(`${NAME[i]} failed. Turn back and cancel step by step.`); k.stat('st', 'Undoing', 'warn'); say.text('Back to cancel').cls('yel');
          for (let j = i - 1; j >= 0; j--) { await walk(X[j]); await pay(j, true); bill[j].set('Canceled', C.sky); pads.color(j, C.sky); money(-COST[j]); k.stat('step', `${j}/3`); await k.wait(200); }
          guide.rotation.y = 0; say.text('Fully refunded').cls('good'); k.stat('st', 'All clean', 'good'); k.stat('paid', vnd(0), 'good'); k.note('No trip, but all the money is back and nobody holds a booking for nothing.', 'good'); return;
        }
        await pay(i); bill[i].set('Booked', C.mint); pads.color(i, C.mint); money(COST[i]); k.stat('step', `${i + 1}/3`); await k.wait(180);
      }
      guide.rotation.y = 0; say.text('Let\'s go!').cls('good'); k.stat('st', 'Success', 'good'); k.puff(guide.position.clone().setY(1.6), { n: 22, color: [C.yellow, C.mint, C.pink] }); k.note('All three steps done. Try making one fail.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.2, .1], box: [11, 3.4, 5.6], az: .16, pol: 1.08, tall: { box: [10.4, 3.2, 5], az: 0, pol: .95 } },
      stats: [['step', 'Steps done'], ['paid', 'Money taken'], ['st', 'Result']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'No undo'], ['yes', 'With saga']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Book trip', main: true },
        { type: 'range', id: 'bad', label: 'Fails at', min: 1, max: 4, value: 3, format: v => ['flight', 'hotel', 'car', 'nowhere'][v - 1] },
      ],
      hello: 'Press “Book trip”. The cars will run out, so watch the money taken.',
      on(id, v) { if (id === 'mode') { saga = v === 'yes'; k.run(async () => reset()); k.note(saga ? 'Each step now comes with a cancel step. Book again.' : 'On failure it stops in place, and nobody cleans up.'); } if (id === 'bad') bad = v; if (id === 'go') book(); },
      tick(dt, t) { plane.position.y = Y + Math.sin(t * 1.4) * .04 + .04; },
    };
  },
};
