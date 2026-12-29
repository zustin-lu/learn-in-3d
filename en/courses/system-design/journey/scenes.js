// Cảnh 3D cho từng sự cố trong ca trực đêm: mô hình phải kể đúng chuyện mà đề đang hỏi.
const J = { jam: true, rate: 9 }, N = (k, x, z, o) => ({ k, x, z, ...o }), V = (nodes, links) => ({ only: [], nodes, links });
const hot = (name, load) => ({ name, st: 'hot', ...(load && { load }) }), dead = name => ({ name, st: 'dead' }), U = (n, name, x = -5, z = 0) => N('users', x, z, { n, ...(name && { name }) });
export const SCENES = {
  boss2: [
    V({ u: U(12), s: N('server', 0, 0, hot('Only server', .95)), db: N('db', 4.4, 0) }, [['u', 's', J], ['s', 'db', { rate: 4 }]]),
    V({ u: U(12), ...Object.fromEntries([1, 2, 3, 4, 5].map(i => ['s' + i, N('server', 2, (i - 3) * 2.3, i === 3 ? dead('Machine 3 frozen') : { name: 'Machine ' + i, load: .5 })])) }, [1, 2, 3, 4, 5].map(i => ['u', 's' + i, { rate: 3, color: i === 3 ? '#d9705a' : undefined }])),
    V({ u: U(4, '', -5, -2.4), v: U(5, 'Logged out, cart lost', -5, 2.4), a: N('server', 1.6, -2.4, { name: 'Machine A', load: .3 }), b: N('server', 1.6, 2.4, dead('Machine B just died')) }, [['u', 'a', { rate: 3 }], ['v', 'b', { rate: 1 }]]),
  ],
  boss3: [
    V({ u: U(3, 'A few searches a minute'), s: N('cluster', 0, 0, { load: .1 }), db: N('db', 4.8, 0, hot('Reads all 20M rows', .9)) }, [['u', 's', { rate: .6 }], ['s', 'db', { slow: true, rate: 1 }]]),
    V({ u: U(14, '30k requests/s'), s: N('cluster', 0, 0, { load: .3 }), db: N('db', 4.8, 0, hot('The same question', .98)) }, [['u', 's', { rate: 12 }], ['s', 'db', J]]),
    V({ u: U(6, 'Ordering customer', -5, -2.2), r: N('monitor', -4.6, 2.6, { name: 'End-of-day report' }), db: N('db', 2.4, 0, hot('Database', .96)) }, [['u', 'db', { slow: true, rate: 2 }], ['r', 'db', J]]),
    V({ s: N('cluster', -4, 0, { name: 'Server cluster', load: .2 }), db: N('db', 1, 0, hot('Primary (writes)', .99)), r1: N('replica', 5, -2, { name: 'Replica 1', load: .3 }), r2: N('replica', 5, 2, { name: 'Replica 2', load: .3 }) }, [['s', 'db', J], ['db', 'r1', { oneway: true, rate: 4 }], ['db', 'r2', { oneway: true, rate: 4 }]]),
  ],
  boss4: [
    V({ st: N('storage', -3, 0, { name: 'Storage in Vietnam' }), a: U(6, 'Customers in Vietnam', -4, -4), b: U(7, 'Europe: stuttering', 7, 1.6) }, [['a', 'st', { rate: 6 }], ['b', 'st', { slow: true, rate: 3, size: .17 }]]),
    V({ u: U(7), ...Object.fromEntries([1, 2, 3, 4].map(i => ['s' + i, N('server', 2, (i - 2.5) * 2.5, i === 2 ? { name: 'Machine 2: has the PDF', st: 'good' } : { name: `Machine ${i}: no PDF` })])) }, [1, 2, 3, 4].map(i => ['u', 's' + i, { rate: 2 }])),
    V({ u: U(8, 'Sees the old logo'), c: N('cdn', 0, 0, hot('CDN: old logo')), st: N('storage', 5, 0, { name: 'Storage: new logo', st: 'good' }) }, [['u', 'c', { rate: 6 }], ['c', 'st', { off: true }]]),
  ],
  boss5: [
    V({ u: U(8, '4-minute wait'), s: N('server', 0, 0, hot('Processing video', .97)), st: N('storage', 5, 0) }, [['u', 's', { slow: true, rate: 2, size: .18 }], ['s', 'st', { slow: true, rate: 1, size: .18 }]]),
    V({ q: N('queue', -4.4, 0, { name: 'Queue redelivers', n: 5 }), a: N('worker', 0, -2.3, dead('Sent, then died')), b: N('worker', 0, 2.3, hot('Sending again')), u: U(2, 'Gets 2 emails', 4.6, 0) }, [['q', 'a', { rate: 2, oneway: true }], ['q', 'b', { rate: 2, oneway: true }], ['b', 'u', { rate: 2, oneway: true }]]),
    V({ o: N('svc', -4.6, 0, { name: 'Ordering' }), t: N('bus', -.6, 0, { name: 'Publishing: new order' }), k: N('svc', 3.8, -3, { name: 'Kitchen', col: '#ffe9a8' }), w: N('svc', 3.8, 0, { name: 'Storage', col: '#ffd9e4' }), p: N('svc', 3.8, 3, { ...hot('Analytics: not listening'), col: '#c9f5e0' }) }, [['o', 't', { rate: 3, oneway: true }], ['t', 'k', { rate: 3, oneway: true }], ['t', 'w', { rate: 3, oneway: true }]]),
  ],
  boss6: [
    V({ u: U(8, '45-second wait'), h: N('web', -.8, 0, hot('Home page stuck')), m: N('svc', 3.8, -2.4, { name: 'Menu: 20 ms' }), g: N('svc', 3.8, 2.4, { ...hot('Suggestions: 45 s'), col: '#ffe9a8' }) }, [['u', 'h', { slow: true, rate: 2 }], ['h', 'm', { rate: 5 }], ['h', 'g', { slow: true, rate: 1 }]]),
    V({ u: U(14, '10k devices, same second'), s: N('server', 1.6, 0, dead('Up, then down again')) }, [['u', 's', { ...J, rate: 14 }]]),
    V({ p: U(3, 'Partner: 20k calls/min', -4.6, -2.6), u: U(6, 'Normal customers', -4.6, 2.6), a: N('cluster', 1.8, 0, hot('Your API', .97)) }, [['p', 'a', { ...J, rate: 14 }], ['u', 'a', { slow: true, rate: 1.5 }]]),
    V({ u: U(8, 'Always has to wait'), o: N('server', -.4, 0, hot('Waits out the timeout', .92)), m: N('mail', 4, 0, dead('Third-party SMS')) }, [['u', 'o', { slow: true, rate: 3 }], ['o', 'm', { rate: 3 }]]),
  ],
  boss7: [
    V({ d: N('server', -4, 0, { name: 'Wrong delete command', st: 'hot' }), a: N('db', .6, 0, hot('Primary: 0 customers')), b: N('replica', 4.8, 0, hot('Standby: 0 customers')) }, [['d', 'a', J], ['a', 'b', { oneway: true, rate: 5, color: '#d9705a' }]]),
    V({ u: U(5), s: N('server', -.6, 0, { name: 'Order and stock' }), a: N('shard', 4, -2, { name: 'Orders table: +1', st: 'good' }), b: N('shard', 4, 2, hot('Stock table: unchanged')) }, [['u', 's', { rate: 3 }], ['s', 'a', { rate: 3 }], ['s', 'b', { off: true }]]),
    V({ ...Object.fromEntries([1, 2, 3].map(i => ['s' + i, N('server', -3, (i - 2) * 2.6, hot(`Machine ${i}: 8 a.m., send!`))])), u: U(1, 'Boss: 3 reports', 3, 0) }, [1, 2, 3].map(i => ['s' + i, 'u', { rate: 2, oneway: true }])),
    V({ u1: U(5, 'Hanoi customers', -4, -2.7), u2: U(5, 'Saigon customers', -4, 2.7), a: N('db', 2, -2.7, { name: 'Hanoi: 120 likes' }), b: N('db', 2, 2.7, { name: 'Saigon: 118 likes' }) }, [['u1', 'a', { rate: 3 }], ['u2', 'b', { rate: 3 }], ['a', 'b', { off: true }]]),
  ],
  boss8: [
    V({ u: U(5), s: N('server', -.4, 0, hot('New version just shipped')), db: N('db', 4, 0) }, [['u', 's', { rate: 3 }], ['s', 'db', { rate: 3 }]]),
    V({ u: U(4, 'Keeps asking: any news?'), s: N('server', 2, 0, { name: 'News is 29 seconds old', st: 'good' }) }, [['u', 's', { rate: .5, slow: true }]]),
    V({ u: U(5, 'Typed: banh mi'), s: N('server', -.4, 0), db: N('db', 4.2, 0, hot('No “banh mi” found')) }, [['u', 's', { rate: 3 }], ['s', 'db', { rate: 3 }]]),
    V({ u: U(9, 'App is so slow!'), g: N('gateway', -1, 0), ...Object.fromEntries([1, 2, 3, 4].map(i => ['s' + i, N('svc', 3.2, (i - 2.5) * 2.2, { name: '???' })])) }, [['u', 'g', { slow: true, rate: 4 }], ...[1, 2, 3, 4].map(i => ['g', 's' + i, { slow: true, rate: 1.5 }])]),
  ],
};
