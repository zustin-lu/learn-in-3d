export default {
  real: 'Circuit breaker box',
  map: [['Power is on', 'Closed: calls go through'], ['Short circuit, breaker trips', 'Open: cut off, fail at once'], ['Flip it back to test once', 'Half-open: try a few calls'], ['Backup flashlight', 'Fallback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'When there\'s a short at home, the breaker trips and cuts the power so the house doesn\'t burn. Later you flip it to test, and if the short is gone, it stays on.',
  kid: ['How is that different from hanging up after a long wait?',
    ['You hang up after waiting. A breaker knows the other side is broken, so it doesn\'t call at all.', '“If I know the shop\'s closed, I don\'t walk there!”'],
    ['A timeout applies per request, while a breaker counts errors and fails fast for all.', '“What\'s fail fast?” Correct, but Na can\'t tell them apart yet. Try: one makes you wait, one doesn\'t.'],
    ['They\'re exactly the same, just two different names for the very same thing.', '“So I only need to learn one?” They differ: hanging up still costs a wait each time, a breaker stops calling.']],
  gaps: [
    ['How do you know when to reconnect?', 'After a while, let one or two calls try. If they work, reconnect. If not, stay cut.', 'Press “Fixed” and wait a moment.'],
    ['What if a customer needs it while it\'s cut off?', 'Answer with something you already have, like yesterday\'s best sellers list.', 'Pick “With breaker”, then press “Break service”.'],
    ['Does one error cut it off?', 'No. Only many errors in a short time cut it, or it would keep flickering.'],
  ],
  when: ['Calling a service or third party that often fails', 'There\'s an acceptable stand-in answer', 'You want a broken service to have time to recover'],
  cost: ['You have to choose the trip threshold and wait time', 'A touchy threshold trips for no good reason', 'The fallback needs writing and testing too'],
  numbers: [['Common trip threshold', '~50% errors'], ['Wait before retrying', '~30 seconds']],
  say: 'I wrap the payment call in a circuit breaker: past the error threshold it opens and returns a fallback at once, and after about 30 seconds it lets a few test calls through. So a broken service can\'t drag mine down.',
  deep: [
    ['How is it different from timeouts and retries?', 'A timeout caps one wait, a retry rescues a brief glitch. A circuit breaker remembers the other side is down and stops calling. You usually use all three.'],
    ['What can a fallback be?', 'Old cached data, a default value, a queue to process later, or a clear “this feature is taking a break” message.'],
    ['With 20 servers, where does the breaker state live?', 'Usually each server keeps its own, which is simple and good enough. Sharing via Redis syncs better but adds another thing that can fail.'],
  ],
  quiz: [
    { q: 'The breaker is open. A new request arrives. What happens?', a: ['It calls the other service as usual', 'It returns the fallback, no call made', 'It queues until the service recovers'], ok: 1, why: 'Open means cut off. Answering at once frees your threads and gives the other side a rest.' },
    { q: 'In half-open, the test call fails. What does the breaker do?', a: ['Go back to open and wait more', 'Switch straight to closed', 'Keep trying until it works'], ok: 0, why: 'The other side isn\'t well yet. Stay cut off a while longer, then try again.' },
    { q: 'The product recommendation service is down. Best fallback?', a: ['Show a 500 error for the whole page', 'Make users wait until it recovers', 'Show a saved best sellers list'], ok: 2, why: 'Recommendations are a side feature. People can still buy, the list just fits their taste a bit less.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14;
    k.platform(12, 5, '#fff3d1', Y);
    const shop = k.shop(C.pink); shop.scale.setScalar(.78); shop.position.set(-4.3, Y, -.5); shop.rotation.y = .25;
    const pay = k.server({ h: 2, w: 1.2 }); pay.position.set(4.6, Y, -.6); pay.rotation.y = -.3;
    // Hộp cầu dao
    const box = k.build([[G.box(1.9, .14, 1, .04), C.steel, 0, .07, 0], [G.box(.3, .8, .3, .05), C.steel, 0, .5, -.1, { f: 'metal' }], [G.box(1.8, 2.3, .5, .1), C.gray, 0, 1.95, 0], [G.box(1.56, 2.06, .06, .05), C.white, 0, 1.95, .24], [G.box(.3, 1.2, .06, .04), C.dark, 0, 1.75, .28], [G.box(.16, .16, .7, .04), C.dark, -1, 1.9, 0], [G.box(.16, .16, .7, .04), C.dark, 1, 1.9, 0]]);
    box.position.set(0, Y, -.6);
    const lever = k.build([[G.cyl(.13, .13, .5, 16), C.steel, 0, 0, 0, { rz: Math.PI / 2, f: 'metal' }], [G.box(.12, .12, .72, .04), C.steel, 0, 0, .36, { f: 'metal' }], [G.box(.62, .22, .24, .08), C.red, 0, 0, .74]]); box.add(lever); lever.position.set(0, 1.75, .3);
    const lamp = k.mesh(G.sph(.15), C.mint, { emissive: C.mint, glow: .9 }); box.add(lamp); lamp.position.set(-.52, 2.72, .28);
    const word = k.sign('Closed', .95, .34, { bg: 'none', fg: C.navy }); box.add(word); word.position.set(.2, 2.72, .29);
    // Dự phòng
    const fb = k.build([[G.box(1.7, .7, .8, .07), C.white, 0, .35, 0], [G.box(1.82, .08, .92, .03), C.wood, 0, .73, 0], [G.box(1.4, .3, .03, .01), C.sky, 0, .36, .41], [G.box(.7, .1, .5, .02), C.paper, -.3, .82, 0], [G.cyl(.12, .12, .3, 14), C.yellow, .5, .92, 0]]); fb.position.set(-.4, Y, 1.75);
    const p1 = k.path([[-3.2, 1.35, -.2], [-2.1, 1.15, -.4], [-.95, 2.02, -.6]]), p2 = k.path([[.95, 2.02, -.6], [2.4, 1.2, -.5], [4, 1.4, -.5]]);
    const pf = k.path([[-1, 1.9, -.4], [-1.1, 1.7, .9], [-.7, 1.1, 1.6]]), pb = k.path([[-.9, 1.1, 1.75], [-2.4, 1.2, 1.4], [-3.4, 1.2, .3]]);
    k.pipe(p1, { color: C.dark, r: .055 }); k.pipe(p2, { color: C.dark, r: .055 });

    let on = false, down = false, st = 'closed', fails = 0, hang = 0, next = 0, open = 0, probing = false, ep = 0, seen = 0, shopHot = false;
    const NAMES = { closed: ['Closed', C.mint, .62], open: ['Open', C.red, -.62], half: ['Half-open', C.yellow, 0] };
    const bl = k.explain(box, 'Breaker', () => !on ? 'not installed, wired straight: when they break, you take the hit.' : st === 'open' ? 'open: no calls to the other side, fallback answers right away.' : st === 'half' ? 'letting exactly one call through to see if they\'re better.' : 'closed, power on: calls go through and errors get counted.', { y: 3.3 });
    k.explain(shop, 'Shop', 'every order needs to call the payment service.', { y: 2.7 });
    const pl = k.explain(pay, 'Payments', () => down ? 'broken: makes you wait ages, then fails.' : 'an outside service that usually answers in ~100 ms.', { y: 2.35, x: -.5 });
    const fl = k.explain(fb, 'Fallback', 'takes the order, offers to pay later or in cash.', { y: 1.35 });
    const stats = () => { k.stat('st', on ? NAMES[st][0] : 'None', !on ? '' : st === 'closed' ? 'good' : st === 'open' ? 'bad' : 'warn'); k.stat('hang', hang, hang > 4 ? 'bad' : ''); };
    const set = s => { st = s; const [n, c, r] = NAMES[s]; word.set(n); lamp.material.color.set(c); lamp.material.emissive.set(c); k.move(lever, { rx: -r }, 260, k.ease.back, 0, true); if (s === 'open') { open = 4.5; k.puff([0, 2.2, 0], { color: [C.yellow, C.white], n: 16, up: 2.4 }); } if (s === 'half') probing = false; stats(); };
    const heat = () => { const h = hang > 5; if (h !== shopHot) { shopHot = h; k.state(shop, h ? 'hot' : null); } };
    const reset = () => { ep++; k.run(async () => {}); hang = fails = 0; probing = false; next = .2; seen = 0; heat(); k.stat('ms', '~100 ms', 'good'); set('closed'); };
    const back = async e => { await k.send(pf, { color: C.sky, speed: 7, size: .14 }); if (e === ep) k.send(pb, { color: C.sky, speed: 7, size: .14 }); };
    const req = async () => {
      const e = ep; await k.send(p1, { color: C.yellow, speed: 5.5 }); if (e !== ep) return;
      if (on && (st === 'open' || st === 'half' && probing)) { k.stat('ms', '~5 ms', 'good'); return back(e); }
      if (st === 'half') probing = true;
      hang++; stats(); heat(); await k.send(p2, { color: C.yellow, speed: 5.5 });
      const bad = down; await k.wait(bad ? 3000 : 120); hang--; stats(); heat();
      k.send(p2, { color: bad ? C.red : C.mint, speed: 7, rev: true }); k.send(p1, { color: bad ? C.red : C.mint, speed: 7, rev: true });
      if (!on || st !== 'open') k.stat('ms', bad ? '30 seconds' : '~100 ms', bad ? 'bad' : 'good');
      if (!on) { if (bad && ++seen === 4) k.note('Every order waits 30 seconds, then fails. The shop jams up too.', 'bad'); return; }
      if (bad) { fails++; if (st === 'half') { k.note('The test call failed: cut off again, retry later.', 'bad'); set('open'); } else if (st === 'closed' && fails >= 3) { k.note('Errors in a row passed the threshold: the breaker trips and answers with the fallback.', 'good'); set('open'); } }
      else { fails = 0; if (st === 'half') { set('closed'); k.note('The test call worked: close the breaker and carry on as normal.', 'good'); } }
    };
    const setOn = v => { on = v; const g = v ? null : 'ghost'; k.state(box, g); k.state(lever, g); lamp.visible = word.visible = v; k.state(fb, g); fl.show(v); bl.text(v ? 'Breaker' : 'No breaker yet'); reset(); };
    const setDown = v => { down = v; k.state(pay, v ? 'dead' : null); pl.text(v ? 'Payments broken' : 'Payments').cls(v ? 'hot' : ''); if (v) k.puff([4.6, 2.3, -.6], { n: 14, color: ['#66756f', C.steel], g: -.5, up: .8, size: .17, life: 1.4, grow: true }); };
    setOn(false);

    return {
      fit: { center: [0, 1.6, 0], box: [11.6, 3.7, 4.4], az: .14, pol: 1.12, tall: { box: [11.4, 3.7, 3.8], az: .1, pol: 1.05 } },
      stats: [['st', 'Breaker'], ['hang', 'Stuck orders'], ['ms', 'Customer wait']],
      controls: [
        { type: 'seg', id: 'on', options: [['no', 'Wired straight'], ['yes', 'With breaker']], value: 'no' },
        { type: 'btn', id: 'down', label: 'Break service', main: true },
        { type: 'btn', id: 'up', label: 'Fixed' },
      ],
      hello: 'The shop calls payments as normal. Press “Break service”.',
      on(id, v) {
        if (id === 'on') { setOn(v === 'yes'); k.note(v === 'yes' ? 'Now a breaker counts errors, with a fallback answer ready.' : 'A straight wire, nothing to protect you.'); }
        if (id === 'down') { setDown(true); reset(); k.note('Payments is broken: it takes your request, then stays silent for ages.'); }
        if (id === 'up') { setDown(false); k.note(on && st !== 'closed' ? 'Fixed. The breaker will let one test call through on its own.' : 'The service is back to normal.', 'good'); }
      },
      tick(dt, t) {
        next -= dt; if (next <= 0) { next = .55; req(); }
        if (on && st === 'open' && (open -= dt) <= 0) { set('half'); k.note('Break\'s over: letting exactly one test call through.'); }
        if (shopHot) shop.position.x = -4.3 + Math.sin(t * 55) * .03;
      },
    };
  },
};
