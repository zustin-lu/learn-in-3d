// Mô phỏng tải thuần: vào là cấu hình, ra là độ trễ, lỗi, chi phí và chỗ nghẽn. Số liệu là ước lượng để học, không phải báo giá.
export const SERVERS = [1, 2, 3, 5, 10, 20, 50, 100, 200, 500], CACHES = [0, 1, 3, 6, 10], REPLICAS = [0, 1, 2, 5], SHARDS = [1, 2, 4, 8, 16], WORKERS = [0, 1, 5, 20, 100, 400];
export const START = { users: 20000, servers: 1, big: false, lb: false, limiter: false, cdn: false, storage: false, workers: 0, breaker: false, index: false, cache: 0, replicas: 0, shards: 1, kill: {} };
// Sức chịu của một máy, đơn vị việc mỗi giây (một request API đọc = 1 đơn vị ở server; một query có index = 1 đơn vị ở database).
const CAP = { small: 1000, big: 4000, db: 10000, cache: 100000, worker: 200, storage: 50000, lb: 2e6 };
const pass = r => (r > 1 ? 1 / r : 1);
const wait = r => (r < .97 ? 1 / (1 - r) : 33 + Math.min(270, (r - .97) * 60));

export function simulate(c) {
  const k = c.kill || {}, users = c.users * (k.front ? 10 : 1), rps = users / 10; // mỗi khách online ~1 request mỗi 10 giây
  const stat = rps * .5, write = rps * .05, read = rps * .45;                      // một nửa là ảnh, 45% đọc, 5% ghi
  const L = {}, dead = {};

  // Ảnh: CDN đỡ 95%, phần còn lại rơi xuống kho file hoặc server
  const origin = stat * (c.cdn ? .05 : 1);
  if (c.cdn) L.cdn = Math.min(.6, rps / 3e6);
  if (c.storage) L.storage = origin / CAP.storage;

  // Server
  const paySlow = k.pay && !c.breaker, up = c.servers - (k.server ? 1 : 0), used = c.lb ? up : (k.server ? 0 : 1);
  const cap = used * (c.big ? CAP.big : CAP.small) * (paySlow ? .2 : 1);
  const work = read + write * (c.workers ? 1.5 : 6) + (c.storage ? 0 : origin * .5);
  let sr = cap ? work / cap : Infinity, shed = 0;
  if (c.limiter && sr > .85 && cap) { shed = 1 - .85 / sr; sr = .85; }
  if (k.server) dead.server = true;
  const okS = cap ? pass(sr) * (1 - shed) : 0;
  L.server = cap ? sr : 0;
  if (c.lb) L.lb = rps / CAP.lb;

  // Cache rồi tới database: chỉ nhận phần đã lọt qua server
  const nodes = c.cache - (k.cache && c.cache ? 1 : 0), cr = nodes ? read * okS / (nodes * CAP.cache) : 0;
  const hit = nodes ? .9 * (nodes / c.cache) * pass(cr) : 0;
  if (c.cache) { L.cache = nodes ? cr : 0; if (k.cache) dead.cache = true; }
  const cost = c.index ? 1 : 25, rq = read * okS * (1 - hit) * cost / c.shards, wq = write * okS * (c.index ? 2.3 : 2) / c.shards;
  const reps = c.replicas - (k.db && c.replicas ? 1 : 0), noPrimary = k.db && !c.replicas;
  const primary = noPrimary && c.shards < 2 ? 0 : (wq + (reps ? 0 : rq)) / CAP.db, replica = reps ? (rq / reps + wq / 2) / CAP.db : 0;
  L.db = primary; if (c.replicas) L.replica = replica;
  if (k.db) dead.db = true;

  // Hàng đợi: dồn việc không làm khách chờ, nhưng là một món nợ
  if (c.workers) L.queue = write * okS / (c.workers * CAP.worker);
  const backlog = (L.queue || 0) > 1;

  const hurt = noPrimary ? 1 / c.shards : 0; // mất một shard chỉ mất phần dữ liệu của shard đó
  const okRead = hit + (1 - hit) * (1 - hurt) * pass(reps ? replica : primary), okWrite = (1 - hurt) * pass(primary) * (k.pay ? .8 : 1);
  const okApi = okS * (.9 * okRead + .1 * okWrite), okStatic = c.storage ? pass(L.storage) : c.cdn ? .95 + .05 * okS : okS;
  const err = Math.max(0, 1 - (okApi + okStatic) / 2);

  const dbMs = (c.index ? 5 : 120) * wait(reps ? replica : primary);
  let p95 = 40 + (c.cdn ? 0 : 110) + 15 * wait(L.server) + (hit > .5 ? 1 + dbMs * .5 : dbMs) + (c.workers ? 4 : 160) + (paySlow ? 6000 : 0);
  if (!cap || err > .98) p95 = 10000;
  p95 = Math.min(10000, p95);

  const usd = c.servers * (c.big ? 260 : 50) + (c.lb ? 25 : 0) + (c.limiter ? 10 : 0) + c.cache * 110 + c.shards * (1 + c.replicas) * 200 + (c.workers ? 40 + c.workers * 25 : 0) + (c.storage ? 25 : 0) + (c.cdn ? 50 + stat * .02 : stat * .05);
  const r = { rps, users, p95, err, usd, load: L, dead, hit, shed, backlog, idle: !c.lb && c.servers > 1 };
  r.neck = neck(c, k, r, { cap, paySlow, noPrimary, readHeavy: rq / Math.max(1, reps) > wq / (reps ? 2 : 1) });
  return r;
}

// Chỗ nghẽn duy nhất cần xử trước, kèm câu hỏi gợi ý và đáp án.
function neck(c, k, r, x) {
  const L = r.load, N = (at, name, why, q, a, id) => ({ at, name, why, q, a, id });
  if (!x.cap) return c.servers > 1 ? N('server', 'Server down', 'The only server taking customers is down, and nothing sends work to the others.', 'Who will send customers to a machine that still works?', 'Turn on the load balancer. It health-checks each machine and skips the ones that are down.', 'load-balancer') : N('server', 'Server down', 'There\'s only one server, so when it goes down, everything goes dark.', 'How can you lose a machine without customers noticing?', 'Run 2 or more servers with a load balancer in front.', 'horizontal-scaling');
  if (x.paySlow) return N('pay', 'Slow payment', 'Each order waits ~10 seconds on the payment partner, holding a slot others need.', 'The partner is stuck. Should you keep standing there waiting?', 'Set a timeout, then turn on the circuit breaker: after too many failures it cuts the calls and tells customers to try again later.', 'circuit-breaker');
  if (x.noPrimary) return N('db', 'Database down', c.shards > 1 ? `One shard is down, so 1/${c.shards} of the data is gone.` : r.hit ? 'Anything not in the cache fails, and so does every write.' : 'There\'s only one copy of the data, and now nothing can read or write it.', 'What if you already had an identical copy?', 'Add a replica. If the primary goes down, the replica is promoted to take its place.', 'failover');
  const cand = [['server', L.server], ['db', L.db], ['replica', L.replica || 0], ['cache', L.cache || 0], ['storage', L.storage || 0]].sort((a, b) => b[1] - a[1]);
  const [at, v] = cand[0];
  if (r.shed > .01) return N('limiter', 'Turning customers away', `The server is held at 85% and the rest is rejected (load shedding): ${Math.round(r.shed * 100)}% of requests.`, 'Blocking only stops the bleeding. To serve everyone, what has to grow?', c.servers > 1 && !c.lb ? 'Turn on the load balancer first, because the other machines are sitting idle.' : 'Add servers, or take work off them: CDN, object storage, a queue.', c.servers > 1 && !c.lb ? 'load-balancer' : 'horizontal-scaling');
  if (v >= .8) {
    const p = v > 1 ? `Taking on ${(v >= 10 ? Math.round(v) : +v.toFixed(1)).toLocaleString('en')}x what it can handle` : `At ${Math.round(v * 100)}% of capacity`;
    if (at === 'server') {
      if (c.servers > 1 && !c.lb) return N(at, 'One server is jammed', `There are ${c.servers} machines but every customer piles onto one.`, 'Who will share customers with the other machines?', 'Turn on the load balancer.', 'load-balancer');
      if (!c.storage && !c.cdn) return N(at, 'The server is jammed', `${p}, much of it just sending images.`, 'Do images need to go through the server?', 'Move images to object storage and a CDN, so the server only does the thinking.', 'cdn');
      if (!c.workers) return N(at, 'The server is jammed', `${p}, and each order also sends its own email and invoice.`, 'What don\'t customers need to wait for?', 'Add a queue and workers to move the heavy work behind the scenes.', 'message-queue');
      return N(at, 'The server is jammed', `${p}.`, 'A bigger machine or more machines?', c.lb ? 'Add servers. With a load balancer on, any number of them gets a share.' : c.big ? 'The machine is maxed out. Turn on the load balancer, then add machines.' : 'A bigger machine is quickest, but it has a ceiling. More machines need a load balancer.', c.lb || c.big ? 'horizontal-scaling' : 'vertical-scaling');
    }
    if (at === 'cache') return N(at, 'The cache is jammed', `${p}.`, 'One Redis machine handles ~100k commands a second. How many do you need?', 'Add cache nodes and split the keys between them.', 'caching');
    if (at === 'storage') return c.cdn ? N(at, 'Object storage is jammed', `${p}, even though the CDN already takes 95%.`, 'When the CDN doesn\'t have a file, who can shield the storage behind it?', 'Raise the CDN hit rate: keep files longer, add a cache layer in front of storage.', 'cdn')
      : N(at, 'Object storage is jammed', `${p}, with every customer downloading from the origin.`, 'It\'s the same image every time. Does every request have to go to storage?', 'Turn on the CDN, and 95% of downloads stop at a spot near the customer.', 'cdn');
    if (!c.index) return N(at, 'The database is jammed', `${p} because every search scans the whole table.`, 'What helps you find a book in a library fast?', 'Add an index on the column you filter by most. It\'s the cheapest fix, so do it first.', 'indexing');
    if (!c.cache) return N(at, 'The database is jammed', `${p}, mostly the same question over and over.`, 'Should the most popular items sit ready at the counter?', 'Add a cache, and ~90% of reads stop reaching the database.', 'caching');
    if (x.readHeavy) return N(at, at === 'db' ? 'The database is jammed' : 'Read replicas are jammed', `${p}, ${r.dead.cache ? 'because the cache is down and every read lands here.' : 'mostly reads.'}`, 'Many people want to read the same book. Should you make more copies?', r.dead.cache ? 'Add cache nodes so you can lose one safely, and add read replicas.' : 'Add read replicas, or add cache nodes.', 'replication');
    return N(at, at === 'db' ? 'The database is jammed' : 'Read replicas are jammed', `${p}, mostly writes.`, 'Replicas only help with reads. What if there are too many writes?', 'Shard: each database holds and writes only part of the data.', 'sharding');
  }
  if (r.backlog) return N('queue', 'Jobs piling up', 'Customers still get fast answers, but emails and invoices run later and later.', 'Work comes in faster than it goes out. Who do you need more of?', 'Add workers until the line gets shorter.', 'message-queue');
  if (r.p95 > 200) {
    if (!c.index) return N('db', 'Slow search', 'Not overloaded yet, but every search scans the whole table.', 'What helps you find a book in a library fast?', 'Add an index.', 'indexing');
    if (!c.workers) return N('server', 'Customers wait on side jobs', 'After ordering, they still wait for the email and invoice.', 'Which jobs can happen later?', 'Add a queue and workers, and answer customers right away.', 'message-queue');
    if (!c.cdn) return N('users', 'Images travel far', 'The system is healthy, but images travel all the way from the origin.', 'How can images sit closer to customers?', 'Turn on the CDN.', 'cdn');
  }
  return null;
}

// Nhiệm vụ: start là cấu hình ban đầu, goal là mốc phải đạt cùng lúc.
export const MISSIONS = [
  { id: 'rush', name: 'Rush hour', users: 20000, text: '20,000 customers, one server. Save the shop before they leave.', goal: { p95: 300, err: .01, usd: 700 }, start: {} },
  { id: 'plug', name: 'Tripped over a cable', users: 15000, text: 'Someone tripped over a cable and knocked out a server. Customers can\'t be allowed to notice.', goal: { p95: 400, err: .01, usd: 700 }, start: { index: true, storage: true, kill: { server: true } } },
  { id: 'pay', name: 'The bank is jammed', users: 30000, text: 'The payment partner is very slow. Don\'t let the whole shop get stuck with it.', goal: { p95: 300, err: .02, usd: 900 }, start: { index: true, servers: 3, lb: true, cdn: true, kill: { pay: true } } },
  { id: 'front', name: 'Front page', users: 40000, text: 'A newspaper just ran your story. There are 10x more customers within a minute.', goal: { p95: 250, err: .01, usd: 4500 }, start: { index: true, servers: 5, lb: true, storage: true, kill: { front: true } } },
  { id: 'cache', name: 'The cache vanishes', users: 500000, text: 'A Redis node goes down at peak hour. Can the database take it?', goal: { p95: 250, err: .01, usd: 6000 }, start: { index: true, servers: 50, lb: true, cdn: true, storage: true, workers: 20, cache: 1, kill: { cache: true } } },
  { id: 'huge', name: 'Ten million customers', users: 10000000, text: 'Lunar New Year. 10 million customers online at once. Build a system that holds.', goal: { p95: 200, err: .01, usd: 90000 }, start: { index: true, servers: 100, lb: true, cdn: true, storage: true, workers: 100, cache: 1 } },
];
export const missionCfg = m => ({ ...START, ...m.start, users: m.users, kill: { ...m.start.kill } });
export const reached = (r, g) => ({ p95: r.p95 <= g.p95, err: r.err <= g.err + 1e-6, usd: r.usd <= g.usd });
export const won = (r, g) => Object.values(reached(r, g)).every(Boolean);
