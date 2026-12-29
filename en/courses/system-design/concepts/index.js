// Mục lục 36 khái niệm, theo 8 chương của hành trình. Nội dung chi tiết + mô hình nằm ở ./<id>.js (tải khi cần).
export const CHAPTERS = [
  { n: 1, name: 'Opening day', users: '10 customers' },
  { n: 2, name: 'The rush', users: '10,000' },
  { n: 3, name: 'The database cries for help', users: '100,000' },
  { n: 4, name: 'Big photos, far away', users: '500,000' },
  { n: 5, name: 'Slow jobs wait in line', users: '1 million' },
  { n: 6, name: 'Defense', users: '3 million' },
  { n: 7, name: 'Not a cent lost', users: '10 million' },
  { n: 8, name: 'Giant scale', users: '100 million' },
];
const c = (ch, id, vi, en, gist) => ({ ch, id, vi, en, gist });
export const CONCEPTS = [
  c(1, 'client-server', 'Client and server', 'Who asks, who answers', 'The browser sends a request, the server does the work and sends back a result.'),
  c(1, 'dns', 'DNS', 'The internet\'s phone book', 'Turns an easy-to-remember name into the server\'s IP address.'),
  c(1, 'database', 'Database', 'A notebook that never forgets', 'Where data is kept for good. It\'s still there after the server shuts down.'),
  c(2, 'vertical-scaling', 'Vertical scaling', 'Get a bigger machine', 'Swap the machine for a stronger one. Fast, but there\'s a ceiling.'),
  c(2, 'horizontal-scaling', 'Horizontal scaling', 'Get more machines', 'Add many identical machines and share the work.'),
  c(2, 'load-balancer', 'Load balancer', 'The one who splits the line', 'Stands in front of the servers, splits requests evenly and skips broken machines.'),
  c(2, 'stateless', 'Stateless servers', 'No server has to remember you', 'Login sessions live in a shared store, so any server can help any customer.'),
  c(2, 'autoscaling', 'Autoscaling', 'Grows and shrinks by itself', 'Adds machines when it\'s busy, removes them when it\'s quiet.'),
  c(3, 'indexing', 'Database index', 'A card catalog for data', 'A sorted catalog that lets the database jump straight to the right row.'),
  c(3, 'caching', 'Caching', 'Keep the popular things close', 'Keep what people ask for most somewhere close and fast, so the database gets fewer questions.'),
  c(3, 'cache-invalidation', 'Cache invalidation', 'Old copies and stampedes', 'The hard part of caching: when to throw away old copies, and how to stop everyone rushing to the database when one expires.'),
  c(3, 'replication', 'Read replicas', 'Copies just for reading', 'One main copy for writing, several copies for reading.'),
  c(3, 'sharding', 'Sharding', 'Split the data up', 'Split the data across many databases, each holding one part.'),
  c(3, 'sql-nosql', 'SQL or NoSQL', 'Strict tables or loose documents', 'Strict tables with relationships, or flexible documents that scale out easily.'),
  c(4, 'object-storage', 'Object storage', 'A cheap warehouse for files', 'Photos and videos live in cheap, almost endless storage. The database only keeps the link.'),
  c(4, 'cdn', 'CDN', 'A shop near every customer', 'Copy static files to many places around the world, so customers get them from the nearest one.'),
  c(5, 'message-queue', 'Message queue', 'Take a ticket, get served later', 'Take the job, answer the customer right away, do the heavy work later.'),
  c(5, 'pub-sub', 'Pub/Sub', 'Say it once, everyone hears', 'Announce an event once, and everyone who signed up gets it.'),
  c(5, 'idempotency', 'Idempotency', 'Ten taps count as one', 'Sending the same request again doesn\'t change the result.'),
  c(6, 'api-gateway', 'API gateway', 'One front door', 'One door that checks IDs, counts calls and sends each one to the right service.'),
  c(6, 'rate-limiting', 'Rate limiting', 'Only so many calls each', 'Each customer gets a few calls per second. Anything over that is blocked.'),
  c(6, 'timeout', 'Timeout', 'Don\'t wait forever', 'If an answer takes too long, give up, so the whole system doesn\'t get stuck with it.'),
  c(6, 'retry', 'Retry with backoff', 'Try again, politely', 'When an error is temporary, try again, waiting longer each time and not all at once.'),
  c(6, 'circuit-breaker', 'Circuit breaker', 'Cut off what keeps failing', 'When another service is broken, stop calling it, then test it again a bit later.'),
  c(7, 'transactions', 'Transactions', 'All of it or none of it', 'Several steps wrapped into one: all of them happen, or it\'s as if nothing did.'),
  c(7, 'failover', 'Failover and backup', 'A spare machine and a safe copy', 'When the main machine goes down, a standby takes over, and there\'s always a backup.'),
  c(7, 'cap', 'CAP theorem', 'When the network splits', 'When the network splits, do you pick correct data, or always giving an answer?'),
  c(7, 'quorum', 'Quorum', 'The majority wins', 'Write to and read from enough copies that you always see the newest one.'),
  c(7, 'distributed-lock', 'Distributed lock', 'One shared key', 'Many machines want to change the same thing: only the one holding the lock can.'),
  c(7, 'saga', 'Saga', 'Steps you can undo', 'Each service does one step. If one fails, the earlier steps get undone.'),
  c(8, 'microservices', 'Microservices', 'One big app, many small ones', 'Break a big app into many small services, each run by its own team.'),
  c(8, 'search', 'Search index', 'Look up words, not pages', 'Note down ahead of time which word is where, so results show up as you type.'),
  c(8, 'realtime', 'Real-time updates', 'News that comes to you', 'Keep the line open so the server can send news on its own.'),
  c(8, 'observability', 'Observability', 'See inside the system', 'Measure and record everything, so you know what broke, where and why.'),
  c(8, 'deployment', 'Safe deployments', 'Let a few people try it first', 'Let a few customers try the new version first, and roll back right away if it breaks.'),
  c(8, 'multi-region', 'Multi-region', 'Run in many places', 'Run the system in many places: close to customers, and able to survive losing a whole region.'),
];
// Từ hay gõ nhưng không có trong tên
export const ALSO = { indexing: 'b-tree full scan slow query', caching: 'redis memcached ttl', 'cache-invalidation': 'ttl stampede thundering herd', 'load-balancer': 'nginx round robin traffic spread', 'message-queue': 'kafka rabbitmq sqs async', 'pub-sub': 'kafka event topic', 'object-storage': 's3 image photo video file blob', idempotency: 'duplicate double payment charged twice key', 'rate-limiting': 'token bucket 429 limit quota', 'circuit-breaker': 'breaker trip fallback', retry: 'backoff jitter try again', failover: 'backup standby disaster lost data', cap: 'consistency availability partition', quorum: 'consistency w r n majority', saga: 'distributed transaction undo compensate', 'distributed-lock': 'lock redlock mutex', transactions: 'acid commit rollback payment', realtime: 'websocket sse long polling', observability: 'log metric trace monitoring logs metrics traces', deployment: 'canary blue green rollback', stateless: 'session sticky login', 'sql-nosql': 'mongodb postgres mysql cassandra', sharding: 'partition consistent hashing', replication: 'read replica lag', search: 'elasticsearch inverted index full text', cdn: 'cloudflare edge cache', autoscaling: 'kubernetes hpa', dns: 'domain name ip route53', timeout: 'hang wait deadline', microservices: 'monolith split services', 'multi-region': 'geo regions global', 'api-gateway': 'auth routing entry' };
export const byId = Object.fromEntries(CONCEPTS.map((x, i) => [x.id, Object.assign(x, { i })]));
const loaded = {};
export const load = id => (loaded[id] ||= import(`./${id}.js`).then(m => ({ ...byId[id], ...m.default }), e => { delete loaded[id]; throw e; }));
