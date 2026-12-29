// 12 đề phỏng vấn + hàm chấm. File thuần (không DOM) để kiểm tra được bằng node.
export const KINDS = {
  client: { n: 'Users', c: '#e6c27a', ref: 'client-server', d: 'M12 4a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM5 20c.5-4 3.500-6 7-6s6.500 2 7 6' },
  dns: { n: 'DNS', c: '#e3d3a0', ref: 'dns', d: 'M4 6h10l3 3-3 3H4zM20 13H10l-3 3 3 3h10zM12 3v18' },
  cdn: { n: 'CDN', c: '#a9c3cf', ref: 'cdn', d: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' },
  lb: { n: 'Load balancer', c: '#a9c3cf', ref: 'load-balancer', d: 'M4 12h6M10 12l8-6M10 12h9M10 12l8 6M15 5.500l3.500.2-.7 3.400M17.800 15l.7 3.400-3.500.2' },
  gw: { n: 'API gateway', c: '#a9c3cf', ref: 'api-gateway', d: 'M4 20V9l8-5 8 5v11M9 20v-7h6v7M4 20h16' },
  svc: { n: 'Service', c: '#9fc4aa', ref: 'client-server', d: 'M4 4h16v7H4zM4 13h16v7H4zM7.500 7.500h.01M7.500 16.500h.01M12 7.500h5M12 16.500h5' },
  ws: { n: 'WebSocket', c: '#9fc4aa', ref: 'realtime', d: 'M4 9h14l-4-4M20 15H6l4 4' },
  worker: { n: 'Worker', c: '#9fc4aa', ref: 'message-queue', d: 'M12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100' },
  cache: { n: 'Cache', c: '#dfa596', ref: 'caching', d: 'M13 3L5 14h6l-1 7 8-11h-6z' },
  sql: { n: 'SQL', c: '#c2b8d4', ref: 'database', d: 'M5 6c0-1.700 3.100-3 7-3s7 1.300 7 3-3.100 3-7 3-7-1.300-7-3zM5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3' },
  nosql: { n: 'NoSQL', c: '#c2b8d4', ref: 'sql-nosql', d: 'M9 4c-3 0-3 2-3 4s0 4-3 4c3 0 3 2 3 4s0 4 3 4M15 4c3 0 3 2 3 4s0 4 3 4c-3 0-3 2-3 4s0 4-3 4' },
  blob: { n: 'Object storage', c: '#c2b8d4', ref: 'object-storage', d: 'M4 7l2 13h12l2-13M4 7c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3z' },
  search: { n: 'Search', c: '#c2b8d4', ref: 'search', d: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21' },
  queue: { n: 'Queue', c: '#e0b48c', ref: 'message-queue', d: 'M3 8h18v8H3zM8 8v8M13 8v8M18 8v8' },
  mon: { n: 'Monitor', c: '#d3d8cc', ref: 'observability', d: 'M3 13h4l3-8 4 14 3-6h4' },
  ext: { n: 'Third party', c: '#d3d8cc', ref: 'circuit-breaker', d: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6' },
  note: { n: 'Note', c: '#e3d3a0', d: 'M5 4h14v11l-5 5H5zM14 20v-5h5' },
};

const need = (k, label, hint, ans, ref, w = 2) => ({ k: k.split('|'), label, hint, ans, ref, w });
const link = (a, b, label, hint, ans, ref, w = 2) => ({ a: a.split('|'), b: b.split('|'), label, hint, ans, ref, w });
const FLOW = [['client'], ['lb', 'gw'], ['svc', 'ws'], ['sql', 'nosql']];
const flow = (chain, ans) => ({ flow: chain, label: 'Requests flow in the right order', hint: 'Follow the arrows from start to end: is anything broken or pointing backward?', ans, ref: 'client-server', w: 3 });
const front = [
  need('client', 'Users are shown', 'Where does the first request come from?', 'Put a Users block at the left edge as the starting point.', 'client-server', 1),
  need('lb|gw', 'There\'s a front door', '10 machines run the service. Who decides which one gets this request?', 'A load balancer or API gateway sits in front of the services.', 'load-balancer'),
  flow(FLOW, 'Users → Load balancer/Gateway → Service → Database, with arrows following the request.'),
];

const hasDb = need('sql|nosql', 'There\'s a database', 'Turn every machine off and on again. Where is the data?', 'SQL or NoSQL keeps the original. A cache is only a copy.', 'database', 3);

export const PROBLEMS = [
  {
    id: 'rut-gon-link', ic: 'M10 14a4 4 0 005.700 0l3-3A4 4 0 0013 5.300l-1 1M14 10a4 4 0 00-5.700 0l-3 3A4 4 0 0011 18.700l1-1', name: 'URL shortener', level: 1, tests: 'Very read-heavy, unique codes, caching', brief: 'Design a service that turns a long URL into a short link that redirects to the original page.',
    ask: [
      ['How many links are created and opened each day?', 1, 'About 10 million users a day. Links are opened 100x more than created.'],
      ['Do links expire?', 1, 'Kept for 5 years by default, and creators can set their own expiry.'],
      ['Do short codes need to be hard to guess?', 1, 'Yes. Many links point to private documents.'],
      ['Do we need to count clicks?', 1, 'Yes, but the numbers can lag a few minutes.'],
      ['Should I write it in Go or Java?', 0, 'Your choice. It doesn\'t change the design.'],
      ['Does the admin page have dark mode?', 0, 'We\'re not discussing UI today.'],
      ['Does it need to run on Kubernetes?', 0, 'Deployment comes later. Ask about users and data.'],
    ],
    scope: { yes: ['Create short links', 'Open a link to redirect', 'Count clicks'], no: ['Admin UI', 'Ads'], quality: ['Redirect in under 100 ms', 'Opening links almost never fails'] },
    est: { dau: 1e7, per: 10, perL: 'Link opens per user', perMax: 50, ratio: 100, kb: .5, kbL: 'Size of one link', quiz: { q: 'Reads are 100x writes and yearly storage is small. Where do you invest first?', a: ['A cache for the links opened often', 'Shard the database from day one', 'A queue for every single link open'], ok: 0, why: 'Reads dominate and a few links get most opens, so a cache pays off at once. ~1 TB after 5 years doesn\'t need shards.' } },
    api: ['POST /links {url, expires} → {code}', 'GET /{code} → 302 to the original URL', 'GET /links/{code}/stats'], data: ['links(code primary key, url, user_id, expires_at)', 'click_stats(code, hour, country, count), summed by workers'],
    dataQuiz: { q: 'How do you make 7-character codes so two machines never collide?', a: ['Give each machine an ID range, encode the ID in base62', 'Hash the URL, keep the first 7 characters, and done', 'Count the rows now in the table, then just add 1'], ok: 0, why: 'Truncated hashes can still collide. With row counts, two machines get the same number. 62^7 gives ~3.5 trillion codes. For hard-to-guess, scramble the ID first.' },
    rubric: [...front, hasDb, need('cache', 'There\'s a cache', 'A hot link is opened 2,000 times a second. Ask the database 2,000 times?', 'Put Redis between the service and database, holding code → url.', 'caching', 3), link('svc', 'cache', 'Service reads the cache first', 'Who asks the cache?', 'Connect service to cache: return on a hit, ask the database only on a miss.', 'caching'), need('queue', 'Click counting doesn\'t block redirects', 'Must the visitor wait for the stats to be saved before redirecting?', 'Push the click event to a queue and return 302 at once.', 'message-queue'), link('queue', 'worker|svc', 'Something takes jobs from the queue', 'Events sit in the queue. Who adds them up?', 'A worker takes them in batches, sums them and writes the stats table.', 'message-queue')],
    waste: { ws: 'Nothing needs instant pushes here.', search: 'Lookups go by primary key, no search engine needed.', blob: 'Only short strings are stored, no files.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 1], ['c', 'svc', 2, 1, 'Link API'], ['d', 'cache', 3, 0, 'Redis'], ['e', 'sql', 3, 1, 'links'], ['f', 'queue', 2, 2, 'Click events'], ['g', 'worker', 3, 2, 'Sum up'], ['h', 'nosql', 4, 2, 'Stats']], e: ['ab', 'bc', 'cd', 'ce', 'cf', 'fg', 'gh'] },
    walk: ['Create: the API takes an ID from its range, scrambles it, encodes base62, writes to links.', 'Open: ask Redis first, read the database only on a miss, return 302.', 'Stats: fire an event into the queue, workers sum it later.'],
    deep: [['Return 301 or 302?', 'With 301 the browser remembers it: less load, but you lose click data. To count clicks, use 302.'], ['What if the whole country opens one link?', 'Hot key: keep a copy in each API machine\'s memory for a few seconds, or copy the key across Redis nodes.'], ['Bots guessing codes to see private links?', 'After 5 years, about 2,000 guesses of 7-character codes hit a link. Use longer random codes for private ones, rate limit, and require login.']],
  },
  {
    id: 'bang-tin', ic: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5', name: 'Social media feed', level: 2, tests: 'Fan-out on write or on read', brief: 'Design a news feed: users post, and opening the app shows new posts from people they follow.',
    ask: [
      ['How many can one person follow? How many followers do celebrities have?', 1, 'You can follow up to 5,000. Celebrities have up to 50 million followers.'],
      ['How soon must a new post show up?', 1, 'A few seconds late is fine.'],
      ['Sorted by time or by relevance?', 1, 'The first version just sorts by time.'],
      ['Do posts have photos or videos?', 1, 'Photos yes. Video later.'],
      ['How should database columns be named?', 0, 'That detail doesn\'t affect anything yet.'],
      ['Should it work exactly like Facebook?', 0, 'Too broad a question to help set the scope.'],
      ['Should the like button go left or right?', 0, 'UI is out of scope for this session.'],
    ],
    scope: { yes: ['Post with photos', 'Follow other people', 'View the feed by time'], no: ['AI ranking', 'Direct messages'], quality: ['Feed opens in under 200 ms', 'A few seconds of lag is fine'] },
    est: { dau: 1e8, per: 20, perL: 'Feed opens per user', perMax: 100, ratio: 40, kb: 2, kbL: 'Size of one post (without photos)', quiz: { q: 'Each feed open must gather posts from 500 followed people, peaking at tens of thousands a second. What do you do?', a: ['Prebuild the feed and keep it in a cache', 'Run the JOIN from scratch on every app open', 'Raise the timeout so the query can finish'], ok: 0, why: 'Building on read is 23k × 500 lookups a second. Pushing post IDs at write time is only ~290k writes/s, 40x lighter, though it still needs many Redis nodes.' } },
    api: ['POST /posts {text, media_ids} → {post_id}', 'GET /feed?cursor=… → {items, next_cursor}', 'POST /follows {user_id}'], data: ['posts(post_id, author_id, text, created_at), tra theo (author_id, created_at)', 'follows(follower_id, followee_id)', 'feed:{user_id} in Redis: a list of the newest post_ids'],
    dataQuiz: { q: 'New posts keep landing on top. How do you paginate the feed?', a: ['A cursor at the last post seen', 'OFFSET 20, OFFSET 40, OFFSET 60', 'Load it all, slice it in the app'], ok: 0, why: 'OFFSET shifts when new posts arrive (duplicates) and slows down the deeper you go. A cursor jumps straight to where you were.' },
    rubric: [...front, hasDb, need('queue', 'Fan out posts asynchronously', 'Must posting copy to 1,000 followers before it says done?', 'Save the post, push an event to a queue and reply right away.', 'message-queue', 3), link('queue', 'worker|svc', 'Fan-out worker', 'Who copies the post ID into each follower\'s feed?', 'A worker takes the event, reads the followers and pushes the post_id into each feed.', 'pub-sub'), need('cache', 'Prebuilt feed in cache', 'Users open the app 20 times a day. Rebuild from scratch every time?', 'Keep each person\'s few hundred newest post_ids in Redis.', 'caching', 3), link('worker|svc', 'cache', 'There\'s a cache write and read path', 'Who writes the prebuilt feed, and who reads it?', 'Workers write it, the feed service reads it.', 'caching'), need('blob', 'Photos in object storage', 'Where do 3 MB photos go?', 'Object storage, with only the link in the database.', 'object-storage'), need('cdn', 'CDN for photos', 'Where do faraway users load photos from quickly?', 'A CDN in front of object storage.', 'cdn', 1)],
    waste: { ext: 'The first version needs no external calls.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 2], ['c', 'svc', 1, 1, 'Posting'], ['d', 'svc', 2, 2, 'Feed'], ['e', 'nosql', 2, 1, 'posts, follows'], ['f', 'queue', 2, 0, 'New posts'], ['g', 'worker', 3, 1, 'Fan-out'], ['h', 'cache', 3, 2, 'Ready feeds'], ['i', 'cdn', 0, 0], ['j', 'blob', 1, 0, 'Photos']], e: ['ab', 'ai', 'ij', 'bc', 'bd', 'cj', 'ce', 'cf', 'fg', 'ge', 'gh', 'dh', 'de'] },
    walk: ['Post: save it, upload photos to storage, fire an event, reply at once.', 'Fan-out: a worker reads follows and pushes the post_id into each follower\'s feed.', 'Read: get the ID list from Redis, then fetch the post contents.'],
    deep: [['A celebrity with 50 million followers posts?', 'Don\'t fan out for them. Merge their posts into the prebuilt feed at read time. That\'s the hybrid approach.'], ['What if a user is gone for 6 months?', 'Don\'t prebuild for inactive users. When they return, rebuild from the database.'], ['What if Redis is wiped?', 'Feeds are derived data, rebuilt from posts and follows. Rebuild gradually as people open, to avoid slamming the database.']],
  },
  {
    id: 'chat', ic: 'M4 5h16v11H10l-5 4v-4H4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01', name: 'Chat app', level: 2, tests: 'Long-lived connections, message order, online status', brief: 'Design a 1:1 and small-group chat app with instant delivery and sent and seen status.',
    ask: [
      ['What\'s the largest group size?', 1, 'Up to 200 people.'],
      ['What if the recipient is offline?', 1, 'Store it, send a push notification, and they get everything on opening the app.'],
      ['How long do we keep history?', 1, 'Forever, visible across devices.'],
      ['Can people send files and photos?', 1, 'Photos, up to 20 MB.'],
      ['How rounded should chat bubbles be?', 0, 'Leave that to the design team.'],
      ['Which socket library will we use?', 0, 'Choose later. First we need scale and features.'],
      ['Should we use a blockchain?', 0, 'No requirement calls for one.'],
    ],
    scope: { yes: ['1:1 chat and groups ≤ 200', 'Sent and seen', 'Sync across devices'], no: ['Voice and video calls', 'Search messages'], quality: ['Delivery under 500 ms', 'No lost messages, correct order within a chat'] },
    est: { dau: 5e7, per: 40, perL: 'Messages sent per user', perMax: 200, ratio: 1, kb: .3, kbL: 'Size of one message', quiz: { q: 'At peak, 10 million connections are open and each machine holds ~100k. What follows?', a: ['~100 WebSocket machines and a table of who\'s where', 'One very powerful machine handles every connection', 'Have the app poll the server every second, simply'], ok: 0, why: 'Two people chatting are usually on different machines, so you must know where the recipient is connected to route the message.' } },
    api: ['WS send {chat_id, client_msg_id, text}', 'WS receives {chat_id, seq, from, text}', 'WS read {chat_id, seq}', 'GET /chats/{id}/messages?before=seq'], data: ['messages(chat_id, month, seq, sender_id, text, ts), partitioned by (chat_id, month), ordered by seq', 'members(chat_id, user_id, last_seen_seq)', 'conn:{user_id} → (device, WebSocket machine) pairs, with TTL'],
    dataQuiz: { q: 'Where do messages go, and with what key?', a: ['Wide-column NoSQL, partitioned by chat_id, sorted by seq', 'One single SQL table, with send time as the key', 'Just Redis, because messages must be read very fast'], ok: 0, why: 'Writes are huge and reads are per chat: partition by chat_id, sort by seq, and you read one contiguous slice. Keeping forever, also split by month. Timestamps collide and clocks drift.' },
    rubric: [...front, need('ws', 'Servers that hold connections', 'How does the server push a new message to the recipient\'s device?', 'WebSocket: keep a line open and the server pushes down it.', 'realtime', 3), link('client', 'ws', 'Clients connect to WebSocket servers', 'How does the user\'s phone reach a WebSocket machine?', 'Users → Load balancer → WebSocket, keeping the line open.', 'realtime'), need('cache', 'Know who is connected where', 'An is on machine 3, Binh on machine 8. How does 3 find Binh?', 'Store user → WebSocket machine in Redis, with TTL and heartbeats.', 'stateless'), need('queue', 'Route messages between machines', 'How does a message get from machine 3 to 8, and what if 8 just died?', 'A queue, pub/sub or a direct call. Nothing is lost if it drops: the message is saved and the app asks again from its last seq.', 'pub-sub', 1), need('nosql|sql', 'A write-heavy message store', 'Billions of messages a day, always read per chat. Which store fits?', 'Wide-column NoSQL or sharded SQL, both partitioned by chat_id.', 'sql-nosql'), need('ext', 'Notify offline users', 'Binh has closed the app. How does Binh learn there\'s a message?', 'Send it through Apple\'s and Google\'s push notification services.', 'message-queue', 1)],
    waste: {},
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 1], ['c', 'ws', 2, 1, 'WebSocket servers'], ['d', 'svc', 3, 0, 'Chat'], ['e', 'cache', 2, 0, 'Who\'s where'], ['f', 'nosql', 4, 1, 'Direct messages'], ['g', 'queue', 3, 1, 'Routing'], ['h', 'worker', 3, 2, 'Offline alert'], ['i', 'ext', 4, 2, 'APNs, FCM'], ['k', 'blob', 0, 0, 'Photos']], e: ['ab', 'ak', 'bc', 'ce', 'cd', 'df', 'dg', 'gc', 'gh', 'hi'] },
    walk: ['Send: the message hits a WebSocket server, Chat assigns seq, and marks it sent only after saving.', 'Receive: look up in Redis which server the recipient is on, and push it there.', 'Offline: a worker sends a push, and on opening the app pulls messages from the last seq.'],
    deep: [['How do you avoid duplicates on a flaky network?', 'The app attaches a client_msg_id. If the server has seen it, it returns the old result and doesn\'t save again.'], ['How do you guarantee ordering?', 'It only needs to hold within one chat: increase seq per chat_id, and the app sorts by seq and spots gaps.'], ['What if a WebSocket server dies?', 'Its 100k clients reconnect with random delays to avoid a stampede, then ask for messages from the last seq received.'], ['How do you update online status cheaply?', 'A 30-second heartbeat with TTL. Only notify people who have that chat open.']],
  },
  {
    id: 'xem-video', ic: 'M3 5h18v14H3zM10 9l5 3-5 3z', name: 'Watch video', level: 2, tests: 'Large files, background processing, CDN', brief: 'Design a video upload and streaming platform that plays smoothly on weak and strong networks.',
    ask: [
      ['What\'s the maximum video length and size?', 1, 'Up to 1 hour, 5 GB.'],
      ['How soon after upload must it be watchable?', 1, 'Within a few minutes is fine.'],
      ['Where are viewers, and on what devices?', 1, 'Worldwide, mostly on phones.'],
      ['What\'s the ratio of views to uploads?', 1, 'Views are a few hundred times uploads.'],
      ['Do we need to write a video player from scratch?', 0, 'No. Browsers and apps already have one.'],
      ['Which corner gets the video logo?', 0, 'It doesn\'t affect the system design.'],
      ['Which ffmpeg version do I use?', 0, 'An implementation detail, for later.'],
    ],
    scope: { yes: ['Upload videos', 'Watch in multiple qualities', 'Count views'], no: ['Live streaming', 'Video recommendations'], quality: ['Playback starts under 2 seconds', 'Quality adapts to the network'] },
    est: { dau: 5e7, per: 5, perL: 'Videos watched per user', perMax: 50, ratio: 300, kb: 1e5, kbL: 'Size of one compressed video', quiz: { q: 'Thousands of views a second, tens of MB each. What\'s the bottleneck?', a: ['Bandwidth, so push video to a CDN', 'The CPU of the API server', 'The number of database connections'], ok: 0, why: 'It adds up to thousands of Gbit/s, which can\'t go through your servers. The CDN serves most of it and the origin takes the rest.' } },
    api: ['POST /videos → {id, upload_url}', 'PUT upload_url (in chunks, straight to storage)', 'POST /videos/{id}/complete → queue transcoding', 'GET /videos/{id} → {title, manifest_url}'], data: ['videos(id, owner_id, title, status, manifest_url)', 'Files in storage: /{id}/{quality}/{chunk}.ts'],
    dataQuiz: { q: 'How does a user upload a 5 GB file?', a: ['Straight to object storage with a presigned URL, in chunks', 'Through the API server, which then copies it to storage', 'Saved in a database BLOB column to keep it all tidy'], ok: 0, why: 'Presigned URLs keep bandwidth off the API servers. With chunks, a dropped network only resends the broken piece.' },
    rubric: [...front, hasDb, need('blob', 'File storage for video', 'Where does a 5 GB file go?', 'Object storage, with info and link in the database.', 'object-storage', 3), need('cdn', 'A CDN serves video', 'A viewer in Brazil watches video stored in Singapore. Then what?', 'A CDN keeps video chunks near viewers.', 'cdn', 3), link('cdn', 'blob', 'CDN pulls from the origin', 'If the CDN doesn\'t have a video, where does it get it?', 'Connect the CDN to object storage.', 'cdn'), link('client', 'cdn', 'Viewers get video from the CDN', 'Does video go straight from CDN to viewer, or via the API server?', 'Connect Users to the CDN.', 'cdn', 1), need('queue', 'Queue the transcoding', 'Transcoding takes 10 minutes. Make the uploader sit and wait?', 'Once uploaded, push a job to a queue.', 'message-queue'), link('queue', 'worker|svc', 'Transcoding workers', 'Who makes the 360p, 720p and 1080p versions?', 'A pool of workers pulls jobs from the queue and transcodes chunks in parallel.', 'message-queue'), link('worker|svc', 'blob', 'Workers write results to storage', 'Where do the transcoded versions live?', 'Workers read the original and write new versions to object storage.', 'object-storage', 1)],
    waste: { ws: 'For on-demand video, plain HTTP is enough.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'cdn', 0, 2], ['c', 'lb', 0, 0], ['d', 'svc', 1, 1, 'Video API'], ['e', 'blob', 1, 2, 'Video storage'], ['f', 'sql', 2, 0, 'Video info'], ['g', 'queue', 2, 1, 'To transcode'], ['h', 'worker', 2, 2, 'Transcode'], ['i', 'cache', 1, 0, 'Hot videos']], e: ['ab', 'ac', 'ae', 'cd', 'be', 'df', 'di', 'de', 'dg', 'gh', 'he'] },
    walk: ['Upload: the API issues a presigned URL, the app pushes chunks straight to storage.', 'Process: a queue hands out jobs, workers cut chunks and make several qualities.', 'Watch: the app gets the manifest, loads chunks from the CDN, and drops to 360p on weak networks.'],
    deep: [['Why cut video into chunks of a few seconds?', 'Instant playback, fast seeking, quality switches mid-video, and parallel transcoding.'], ['Counting views on a video with millions of views an hour?', 'Don\'t UPDATE row by row. Collect events in a queue, sum in batches, and accept the lag.'], ['CDNs are expensive. How do you cut the cost?', 'Use newer codecs for popular videos, fewer high qualities for rare ones, negotiate prices. At huge scale, run your own cache boxes.']],
  },
  {
    id: 'goi-xe', ic: 'M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v2.500M18 16v2.500M7.500 14h.01M16.500 14h.01', name: 'Ride hailing', level: 3, tests: 'Live location, nearby search, matching', brief: 'Design a ride-hailing app: find the nearest driver, match the ride, and track the car on a map.',
    ask: [
      ['How often do drivers send their location?', 1, 'About every 4 seconds while the app is on.'],
      ['How many drivers are online at once?', 1, 'About 1 million at peak.'],
      ['What do we match on?', 1, 'Nearest first. A driver takes one ride at a time.'],
      ['Is there in-app payment?', 1, 'Yes, through an external payment gateway.'],
      ['Should we draw our own maps?', 0, 'Use an existing map service.'],
      ['What color are cars on the map?', 0, 'Not important for this session.'],
      ['Do we need a smartwatch app?', 0, 'Out of scope.'],
    ],
    scope: { yes: ['Riders request rides', 'Find and match nearby drivers', 'Track the car\'s location'], no: ['Ride pooling', 'Surge pricing'], quality: ['Match in under 10 seconds', 'A driver never takes two rides'] },
    est: { dau: 1e6, per: 7200, dauL: 'Drivers on the road each day', perL: 'Location updates per driver', perMax: 21600, live: 1, kb: .1, kbL: 'Size of one location', quiz: { q: 'Peaks of hundreds of thousands of location writes a second, and only the latest matters. Where do they go?', a: ['In RAM (Redis Geo), overwrite, drop the silent ones', 'INSERT every location into SQL, then add an index', 'Object storage, with each location as a small file'], ok: 0, why: 'Old locations are worthless in seconds. Overwrite in RAM, split by city across a few Redis nodes. Save trip history separately in batches.' } },
    api: ['WS driver.location {lat, lng}', 'POST /trips {from, to} → {trip_id}', 'POST /trips/{id}/accept'], data: ['trips(id, rider_id, driver_id, status, from, to), driver_id unique among active trips', 'geo:{city} → locations of free drivers', 'seen:{driver_id}, TTL ~30 s, removed from geo on expiry'],
    dataQuiz: { q: 'How do you quickly find drivers within 2 km?', a: ['Split the map into cells (geohash), search yours and neighbors', 'Compute the distance to every single driver in the city', 'Just index the lat column and the lng column separately'], ok: 0, why: 'Geohash turns a position into a string, and nearby ones usually share a prefix. Pick cells wider than 2 km, then also check the 8 neighbors, since a driver may sit just across a border.' },
    rubric: [...front, need('ws', 'Real-time channel', 'Drivers send locations every 4 s and riders watch the car. What connection?', 'WebSocket for both drivers and riders.', 'realtime', 3), link('client', 'ws', 'Drivers connect to WebSocket servers', 'How does the driver\'s phone reach a WebSocket machine?', 'Users → Load balancer → WebSocket, keeping the line open.', 'realtime'), need('cache', 'Latest locations in RAM', 'Where do hundreds of thousands of locations a second go?', 'Redis Geo, overwriting old ones. Drop drivers silent for over 30 s.', 'caching', 3), link('svc|ws', 'cache', 'Matching reads the location store', 'Where does the matching service get nearby drivers?', 'Connect the service to the location store.', 'caching'), need('sql', 'Trips need transactions', 'Two riders get the same driver. Which store can stop that?', 'SQL, with a unique key on driver_id for active trips. A second trip gets rejected.', 'transactions'), need('ext', 'External maps and payments', 'Who computes routes and charges cards?', 'Call a map service and payment gateway. Remember timeouts and retries.', 'timeout', 1), need('queue', 'Trip events', 'End of trip: charge, send receipt, add points. All in one request?', 'Fire an event into a queue and let each side handle it.', 'pub-sub', 1)],
    waste: { search: 'Nearby search uses a spatial index, not text search.' },
    sample: { n: [['a', 'client', 0, 1, 'Riders, drivers'], ['b', 'lb', 1, 1], ['c', 'ws', 2, 0, 'Location'], ['d', 'cache', 3, 0, 'Redis Geo'], ['e', 'svc', 2, 1, 'Matching'], ['f', 'sql', 3, 1, 'trips'], ['g', 'queue', 2, 2, 'Trip events'], ['h', 'worker', 3, 2, 'Charging'], ['i', 'ext', 4, 2, 'Payment gateway']], e: ['ab', 'bc', 'be', 'cd', 'ed', 'ef', 'ec', 'eg', 'gh', 'hi'] },
    walk: ['Location: drivers send it over WebSocket, overwritten in Redis Geo.', 'Match: take drivers in nearby cells, offer one at a time for a few seconds, lock them meanwhile.', 'Finish: fire an event, a worker calls the payment gateway.'],
    deep: [['Two riders grab the same driver?', 'Hold the driver with an expiring lock in Redis. Seal it in SQL: a unique driver_id on active trips rejects the second.'], ['Airport at rush hour: 5,000 cars in one cell?', 'Use smaller cells where crowded, bigger ones where empty (quadtree, H3).'], ['What if the location Redis is lost?', 'Drivers resend within 4 seconds, so it refills. Active trips live in SQL, so nothing is lost.']],
  },
  {
    id: 'ban-ve', ic: 'M3 7h18v3.500a1.500 1.500 0 000 3V17H3v-3.500a1.500 1.500 0 000-3zM14 7v2M14 11v2M14 15v2', name: 'Ticket flash sale', level: 3, tests: 'Contention, no overselling, handling load spikes', brief: 'Design a system that puts 10,000 tickets on sale at 9 a.m. with a million people hitting buy.',
    ask: [
      ['How many tickets, and how many people show up?', 1, '10,000 tickets, about 1 million people in the first minute.'],
      ['How long is a seat held for payment?', 1, 'Hold for 10 minutes, then release the ticket.'],
      ['What\'s the max tickets per person?', 1, 'Up to 4 tickets.'],
      ['Better to undersell or oversell?', 1, 'Never oversell, ever.'],
      ['Paper tickets or e-tickets?', 0, 'It doesn\'t change the sale design.'],
      ['Does the waiting page have background music?', 0, 'No need to discuss it today.'],
      ['Do we support old browsers?', 0, 'Ask later. Worry about a million people rushing in.'],
    ],
    scope: { yes: ['See remaining tickets', 'Hold tickets 10 minutes', 'Pay and get tickets'], no: ['Pick seats on a map', 'Ticket resale'], quality: ['Never oversell a single ticket', 'Still responds under crowds, even if by queuing'] },
    est: { dau: 1e6, per: 40, perL: 'Taps per user', perMax: 200, ratio: 3000, kb: 1, kbL: 'Size of one order', quiz: { q: 'Averaged over a day the QPS is low, but 40 million taps land in the first few minutes. What do you do?', a: ['A waiting room that blocks at the door', 'Size the machines for the daily average', 'Let every tap go straight to the database'], ok: 0, why: '40 million taps in 5 minutes is ~130k/s, ~100x the peak estimate above. With only 10,000 tickets, over 99% will miss: stop them at the door.' } },
    api: ['POST /queue → {position, token}', 'POST /holds {event_id, qty} → {hold_id, expires_at}', 'POST /orders {hold_id, idempotency_key}'], data: ['inventory(event_id, remaining)', 'holds(id, user_id, qty, expires_at)', 'orders(id, hold_id unique, status)'],
    dataQuiz: { q: 'How do you take tickets so the count never goes negative?', a: ['Atomic conditional decrement: only if enough remain', 'Read the count, check it in code, then write the new one', 'Subtract freely, then reconcile it all at the end of day'], ok: 0, why: 'Read-then-write leaves a gap: two machines both see 1 left. Use UPDATE … SET n = n - 4 WHERE n >= 4, or a Redis Lua script that checks and subtracts together.' },
    rubric: [...front, { ...need('gw', 'Block at the door', 'A million people, 10,000 tickets. Let them all in?', 'Gateway: waiting room, rate limits, bot blocking.', 'rate-limiting', 3), alt: /waiting room|virtual queue|wait/i }, need('cache', 'Count tickets in RAM', 'Every hold decrements one SQL row. What if the crowd is huge?', 'Atomic decrement in Redis. If the waiting room lets people in slowly enough, a conditional SQL UPDATE works too.', 'distributed-lock', 1), link('svc', 'cache', 'Hold first, record the order later', 'Who does the hold service ask about remaining tickets?', 'Connect the service to the Redis stock.', 'distributed-lock', 1), need('queue', 'Queue purchase orders', 'The database writes slower than people tap. What\'s the buffer?', 'Orders that got a hold go into a queue, and workers write at the database\'s pace.', 'message-queue', 1), link('queue', 'worker|svc', 'Workers process orders', 'Who pulls orders off the queue?', 'Connect the queue to workers.', 'message-queue', 1), need('sql', 'A reliable order book', 'Can orders and money ever be lost?', 'SQL with transactions is the source of truth.', 'transactions', 3), need('ext', 'Payment gateway', 'How do customers pay?', 'An external payment gateway, with an idempotency key.', 'idempotency', 1)],
    waste: { search: 'It\'s one event, no search engine needed.' },
    sample: { n: [['a', 'client', 0, 1], ['i', 'cdn', 1, 0, 'Static page'], ['b', 'gw', 1, 1, 'Waiting room'], ['c', 'svc', 2, 1, 'Holds'], ['d', 'cache', 2, 0, 'Tickets left'], ['e', 'queue', 3, 1, 'Orders'], ['f', 'worker', 3, 2, 'Order processing'], ['g', 'sql', 4, 1, 'orders'], ['h', 'ext', 4, 2, 'Payment']], e: ['ab', 'ai', 'bc', 'cd', 'ce', 'ef', 'fg', 'fh'] },
    walk: ['Door: static page from the CDN, the gateway hands out numbers and lets people in by batch.', 'Hold: atomic decrement in Redis, expiring after 10 minutes.', 'Buy: order goes to a queue, a worker takes the ticket and records a pending order in SQL, then charges.'],
    deep: [['What if someone holds a ticket and leaves?', 'Holds expire, and the ticket is returned exactly once. Once they tap pay, switch to "paying" so it can\'t expire midway.'], ['Redis dies right at 9?', 'Fail over to a replica, maybe losing the last few holds. Still no oversell, since SQL decrements conditionally before charging.'], ['Charged, but saving the order failed?', 'Retry with the same idempotency key. If it still fails, refund automatically, and reconcile hourly with the gateway.'], ['How do you block bots?', 'Limit per account and IP, single-use waiting room tokens, and a random queue order instead of fastest wins.']],
  },
  {
    id: 'thanh-toan', ic: 'M3 4h2.500l2 11h10l2-8H6.200M9 19.500h.01M16.500 19.500h.01', name: 'Orders and payments', level: 3, tests: 'No double charges, sagas, reconciliation', brief: 'Design the checkout flow of an online store: hold stock, charge, and arrange delivery.',
    ask: [
      ['Do we process cards ourselves or use a gateway?', 1, 'An external gateway. We don\'t store card numbers.'],
      ['What if someone taps pay twice?', 1, 'They must be charged only once.'],
      ['Money taken but the item is out of stock?', 1, 'Refund automatically and tell the customer.'],
      ['Must orders finish instantly, or can they wait?', 1, 'Customers see "processing" and get a result in a few seconds.'],
      ['Do we build a company intro page?', 0, 'Out of scope for the checkout flow.'],
      ['Which font do receipt emails use?', 0, 'Not part of system design.'],
      ['Should we build our own e-wallet?', 0, 'No. Keep the scope to ordering.'],
    ],
    scope: { yes: ['Create orders', 'Hold stock and charge', 'Refund on failure'], no: ['Shopping cart', 'Product recommendations'], quality: ['Never charge twice', 'No lost orders, every step traceable'] },
    est: { dau: 5e6, per: 20, perL: 'Order and product views per user', perMax: 100, ratio: 50, kb: 3, kbL: 'Size of one order', quiz: { q: 'Only a few dozen writes a second, but each order is real money. What comes first?', a: ['Correctness: transactions, ledger, reconciliation', 'Sharding the database so writes get even faster', 'Writing to a cache first for speed, saving it later'], ok: 0, why: 'One strong SQL database handles this write rate easily. The hard part is being right, not being fast.' } },
    api: ['POST /orders (Idempotency-Key) → 202 {order_id}', 'GET /orders/{id} → {status}', 'POST /webhooks/payment (signed)'], data: ['orders(id, user_id, status, total)', 'payments(id, order_id, idempotency_key unique, status)', 'outbox(id, event, sent)'],
    dataQuiz: { q: 'You save the order and send an event to a queue. How do you avoid losing either?', a: ['Write the event to an outbox table with the order, atomically', 'Send to the queue first, then write the database right after', 'Write the database first, and ignore it if the send fails'], ok: 0, why: 'Two systems share no transaction, so a crash in between leaves them out of step. The outbox is written in the same transaction, and another process reads and sends it.' },
    rubric: [...front, need('sql', 'Orders and money in SQL', 'The order and the charge must both be right. Which store has transactions?', 'SQL, with a unique key on idempotency_key.', 'transactions', 3), need('ext', 'Payment gateway', 'Where do customers\' card numbers go?', 'Straight to the payment gateway. We only keep a transaction ID.', 'circuit-breaker'), link('svc|worker', 'ext', 'There\'s a payment gateway call', 'Who calls the gateway, and what if it\'s slow?', 'The payment service calls it, with a timeout and retries on the same idempotency key.', 'retry'), need('queue', 'Connect the order steps', 'After charging you still update stock, ship and email. If one fails, does the whole order fail?', 'An event queue, or an orchestrator calling each step. Retry failed steps, and undo if they fail for good.', 'saga'), link('queue', 'worker|svc', 'Something consumes the events', 'Who receives the order events?', 'Inventory, shipping and email all listen to the queue.', 'pub-sub', 1), need('mon', 'Monitor and reconcile', 'The gateway says paid, we say not. How do you find out?', 'Regular reconciliation with alerts on mismatches.', 'observability', 1)],
    waste: { search: 'Product search is outside this flow.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'gw', 0, 0], ['c', 'svc', 1, 0, 'Ordering'], ['d', 'sql', 2, 0, 'orders + outbox'], ['k', 'worker', 2, 1, 'Send outbox'], ['e', 'queue', 3, 1, 'Order events'], ['f', 'svc', 3, 0, 'Payment'], ['g', 'ext', 4, 1, 'Payment gateway'], ['h', 'svc', 4, 2, 'Inventory'], ['i', 'worker', 3, 2, 'Email, delivery'], ['j', 'mon', 1, 1, 'Reconciliation']], e: ['ab', 'bc', 'cd', 'dk', 'ke', 'ef', 'fd', 'fg', 'eh', 'ei', 'cj'] },
    walk: ['Order: write order and outbox in one transaction, return 202. A worker reads the outbox and sends to the queue.', 'Saga: hold stock, charge, ship. If a step fails, undo the earlier ones.', 'Reconcile: every hour, compare our books with the gateway\'s.'],
    deep: [['The gateway call timed out. Was the money taken?', 'You can\'t know. Check the status or call again with the same idempotency key, never creating a new charge.'], ['Why not one transaction across all three services?', 'Two-phase commit holds locks long and jams if one side dies, and external gateways don\'t support it. A saga fits better.'], ['The webhook arrives twice?', 'Store processed event_ids, and on a repeat return 200 and ignore. Always verify the signature.']],
  },
  {
    id: 'thong-bao', ic: 'M6 16V11a6 6 0 0112 0v5l1.500 2h-15zM10 21h4', name: 'Notification service', level: 1, tests: 'Queues per channel, retries, no duplicates', brief: 'Design a system that sends push, SMS and email to tens of millions of users.',
    ask: [
      ['Which channels are there?', 1, 'Push, SMS and email.'],
      ['Are some urgent and some not?', 1, 'Yes. OTP codes must go now, promos can wait.'],
      ['Can users turn off each type?', 1, 'Yes, and we must respect their choice.'],
      ['Are duplicates a big deal?', 1, 'Very annoying. Try hard to avoid them.'],
      ['Do we become our own carrier to send SMS?', 0, 'No. Use existing providers.'],
      ['What\'s the notification ringtone?', 0, 'Not part of system design.'],
      ['How many images should emails have?', 0, 'The content team decides.'],
    ],
    scope: { yes: ['Send push, SMS, email', 'Notification preferences', 'Track sent or failed'], no: ['Campaign editor', 'Two-way chat'], quality: ['OTP arrives within ~10 seconds', 'No lost messages even if a provider dies'] },
    est: { dau: 3e7, per: 5, perL: 'Notifications per user', perMax: 50, ratio: 1, kb: 1, kbL: 'Size of one notification', quiz: { q: 'A promo goes to 30 million people at once, but OTPs must go now. How do you arrange it?', a: ['Separate queues by urgency level', 'One shared queue, first come first served', 'Send one person at a time, to be safe'], ok: 0, why: 'In a shared line, an OTP waits behind 30 million promos. Split the lines, each with its own workers.' } },
    api: ['POST /notifications {user_id, type, data, dedupe_key} → 202', 'PUT /users/{id}/preferences', 'POST /webhooks/{provider} (delivered, bounced)'], data: ['preferences(user_id, type, channel, on/off)', 'devices(user_id, token, platform)', 'log(id, dedupe_key unique, channel, status), partitioned by day, kept 30 days'],
    dataQuiz: { q: 'A worker sends, then dies before telling the queue. The message comes back. How avoid sending twice?', a: ['Check the dedupe_key in storage before sending', 'Turn off redelivery and accept losing messages', 'Make every message wait a minute before sending'], ok: 0, why: 'Queues usually deliver at least once, so you must deduplicate yourself. A small gap remains between sending and recording: for OTP, rather twice; for promos, rather skip.' },
    rubric: [need('client|svc', 'There\'s a caller', 'Who wants to send notifications?', 'Other services call in. Use the Users block as the caller.', 'client-server', 1), front[1], flow([['svc'], ['queue'], ['worker', 'svc'], ['ext']], 'Receiving service → Queue → Worker → Provider.'), hasDb, need('queue', 'Queue before sending', 'The SMS provider takes 5 seconds. Must the caller wait?', 'Accept the request, queue it and return 202 at once.', 'message-queue', 3), link('queue', 'worker|svc', 'Workers per channel', 'Who pulls messages to send, and will an SMS outage drag email down?', 'A queue and worker pool per channel.', 'message-queue', 3), need('ext', 'Providers deliver', 'Who carries push to the phone?', 'APNs, FCM, and SMS and email providers.', 'circuit-breaker'), link('worker|svc', 'ext', 'Workers call providers', 'Which block talks to the providers?', 'Workers, with timeouts, backoff retries and a dead letter queue.', 'retry'), need('cache|gw', 'Cap the message count', 'A looping bug sends one person 500 messages. Then what?', 'Count per user in Redis and block past a threshold.', 'rate-limiting', 1)],
    waste: { search: 'Nothing to search by words.', cdn: 'No static files to serve.' },
    sample: { n: [['a', 'client', 0, 1, 'Calling service'], ['b', 'lb', 1, 1], ['c', 'svc', 2, 1, 'Notifications'], ['d', 'sql', 2, 0, 'Preferences, log'], ['e', 'cache', 2, 2, 'Counters'], ['f', 'queue', 3, 0, 'Urgent: OTP'], ['g', 'queue', 3, 2, 'Promotions'], ['h', 'worker', 4, 0, 'Urgent send'], ['i', 'worker', 4, 2, 'Normal send'], ['j', 'ext', 5, 1, 'APNs, SMS, email']], e: ['ab', 'bc', 'cd', 'ce', 'cf', 'cg', 'fh', 'gi', 'hj', 'ij'] },
    walk: ['Receive: check preferences and limits, write the log, queue by urgency.', 'Send: workers call providers and retry temporary errors with backoff.', 'Permanent failure: move to the dead letter queue and alert on-call.'],
    deep: [['The SMS provider goes down?', 'The breaker trips and switches to a second provider. Messages stay queued, so none are lost.'], ['A device token has expired?', 'If the provider says the token is bad, delete it from devices and don\'t retry.'], ['Sending 30 million messages at local time?', 'Batch by time zone, schedule each batch and release evenly to stay under provider limits.']],
  },
  {
    id: 'luu-file', ic: 'M3 6h6l2 2.500h10V19H3zM12 16v-4.500M10 13.300l2-2 2 2', name: 'File storage and sync', level: 3, tests: 'Chunking, metadata, device sync', brief: 'Design a Google Drive-style service: upload files, sync across devices, share.',
    ask: [
      ['What\'s the largest file?', 1, 'Up to 10 GB.'],
      ['Does a small edit mean re-uploading the whole file?', 1, 'It shouldn\'t. Upload only the changed parts.'],
      ['Two devices edit the same file?', 1, 'Keep both copies and let the user choose.'],
      ['Can users see old versions?', 1, 'Yes, for 30 days.'],
      ['What should the folder icon look like?', 0, 'The design team handles it.'],
      ['Is there live co-editing?', 0, 'That\'s a different problem. Today is storage and sync.'],
      ['Which brand of hard drive should we buy?', 0, 'Use object storage, no hardware worries.'],
    ],
    scope: { yes: ['Upload and download', 'Sync across devices', 'Sharing and old versions'], no: ['Live co-editing', 'Search file contents'], quality: ['Never lose a file', 'Other devices see changes within seconds'] },
    est: { dau: 1e7, per: 10, perL: 'File opens and edits per user', perMax: 100, ratio: 5, kb: 500, kbL: 'Average size of one write', quiz: { q: 'Thousands of TB of files a year, but file info is tiny. How do you split them?', a: ['Files in object storage, info in SQL', 'Put both in SQL to keep it consistent', 'Put both in Redis to keep things fast'], ok: 0, why: 'Big files need cheap, durable storage. Folders, permissions and versions need transactions and queries.' } },
    api: ['POST /files {name, size, chunks[hashes]} → {missing_chunks, upload_urls}', 'POST /files/{id}/commit {version}', 'GET /changes?cursor=…'], data: ['files(id, owner_id, parent_id, name, version)', 'chunks(hash primary key, path, ref_count)', 'versions(file_id, version, list of hashes)'],
    dataQuiz: { q: 'Cut files into 4 MB chunks named by content hash. What do you gain?', a: ['Upload only changed chunks, store duplicates once', 'Files automatically shrink to half size when saved', 'No database is needed to store any file info now'], ok: 0, why: 'Same content, same hash: an edit uploads one chunk, duplicates are shared. Inserting at the start shifts every later chunk, so avoiding that needs content-defined chunking.' },
    rubric: [...front, need('blob', 'File chunks in object storage', 'Where do thousands of TB go, cheaply and durably?', 'Object storage, with the hash as chunk name.', 'object-storage', 3), link('client', 'blob|cdn', 'App uploads straight to storage', 'Must 4 MB chunks pass through the API server?', 'The API issues presigned URLs, and the app uploads and downloads directly.', 'object-storage', 2), need('sql', 'File info in SQL', 'Rename folders, share and bump versions at once. Which store?', 'SQL with transactions.', 'transactions'), need('queue', 'Announce changes', 'A file changed on the laptop. Who tells the phone?', 'Fire a change event into a queue.', 'pub-sub', 2), need('ws', 'Push updates to other devices', 'How does the phone learn of changes without asking constantly?', 'Keep a connection open (WebSocket or long polling), get notified, then pull changes.', 'realtime'), link('client', 'ws', 'Devices connect to WebSocket servers', 'How does a phone reach a WebSocket machine?', 'Devices → Load balancer → WebSocket, keeping the line open.', 'realtime', 1)],
    waste: {},
    sample: { n: [['a', 'client', 0, 1, 'Devices'], ['b', 'lb', 0, 2], ['c', 'svc', 1, 1, 'File info'], ['d', 'sql', 2, 1, 'files, versions'], ['e', 'blob', 1, 0, 'File chunks'], ['f', 'queue', 2, 2, 'Changes'], ['g', 'ws', 1, 2, 'Notify devices']], e: ['ab', 'bc', 'cd', 'ae', 'ce', 'cf', 'fg', 'bg'] },
    walk: ['Upload: the app chunks the file, sends the hashes, and pushes only missing chunks.', 'Commit: write the new version in one transaction, fire an event.', 'Download: other devices get notified, ask for changes since their last cursor, fetch missing chunks.'],
    deep: [['Two devices edit while offline?', 'At commit, check the base version. If it differs, save a conflict copy instead of overwriting.'], ['Delete a file, delete its chunks?', 'Other files may still use a chunk. Keep a ref count, and a background cleanup deletes chunks at 0.'], ['How do you never lose files?', 'Object storage keeps copies in several zones. Metadata has replicas and backups, with regular restore tests.']],
  },
  {
    id: 'goi-y', ic: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21M8 9h5M8 12h3', name: 'Typeahead suggestions', level: 2, tests: 'Very low latency, precomputing, background updates', brief: 'Design a search box that suggests 5 popular queries as the user types.',
    ask: [
      ['How are suggestions ranked?', 1, 'By popularity over the last 7 days.'],
      ['How fast must it respond?', 1, 'Under 100 ms, including the network.'],
      ['How soon must a newly hot query show up?', 1, 'Within 1 hour is fine.'],
      ['Do we fix typos?', 1, 'Not in version one, just match the prefix.'],
      ['How many pixels wide is the search box?', 0, 'It doesn\'t affect the system.'],
      ['Do we build the results page too?', 0, 'No, just the suggestions.'],
      ['Is there voice support?', 0, 'Out of scope.'],
    ],
    scope: { yes: ['5 suggestions for the typed prefix', 'Update by popularity'], no: ['Typo correction', 'Personalized suggestions'], quality: ['Under 100 ms', 'If it fails, hide suggestions and search still works'] },
    est: { dau: 5e7, per: 80, perL: 'Keystrokes sent per user', perMax: 200, ratio: 10, kb: .05, kbL: 'Size of one logged query', quiz: { q: 'Every keystroke is a request, peaking at ~140k a second, under 100 ms. How?', a: ['Precompute the top 5 per prefix and keep it in RAM', 'SELECT … LIKE, then count and sort on every keypress', 'Keep adding database machines until it\'s fast enough'], ok: 0, why: 'Collecting and ranking is heavy work, so do it ahead in the background. Typing then only looks up one key in RAM.' } },
    api: ['GET /suggest?q=tea → {items:[5]}, Cache-Control: max-age=60', 'POST /search-events (sent in batches)'], data: ['prefix:"tea" → [5 queries] in Redis', 'counts(query, hour, count)'],
    dataQuiz: { q: 'Which structure suits prefix lookups?', a: ['A trie with the top 5 stored at each node', 'A hash table keyed on the complete query', 'A list of queries sorted by creation date'], ok: 0, why: 'A trie walks letter by letter, and each node already holds its top 5. Flattening it into prefix → top 5 in Redis is the same idea.' },
    rubric: [...front.slice(0, 2), flow([['client'], ['lb', 'gw', 'cdn'], ['svc'], ['cache', 'search', 'blob']], 'Users → Load balancer → Suggestion service → Suggestion store.'), need('cache|search|blob', 'Suggestion store in RAM', 'Each keystroke has under 100 ms. Where do you read from?', 'A prefix → top 5 table in Redis, or an in-memory trie in the service, loaded from object storage.', 'caching', 3), link('svc', 'cache|search|blob', 'Service reads the store directly', 'Where does the service get the top 5?', 'Connect the service to the suggestion store.', 'search'), need('queue', 'Collect searches via a queue', 'How do you learn what\'s hot without slowing searchers?', 'Write search events to a queue.', 'message-queue', 2), link('queue', 'worker', 'Workers count and rank', 'Who computes the new top 5 each hour?', 'Workers aggregate by hour and rebuild the suggestion table.', 'message-queue', 2), link('worker', 'cache|search|nosql|blob|sql', 'Results flow into the store', 'Once computed, where do results go?', 'Workers write a new table and swap it in at once, without editing row by row.', 'cache-invalidation', 2)],
    waste: { ws: 'Each keypress is a small HTTP call that can be cached. WebSocket can\'t be cached on a CDN.', ext: 'No external services needed.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 1], ['c', 'svc', 2, 1, 'Suggest'], ['d', 'cache', 3, 1, 'prefix → top 5'], ['e', 'queue', 2, 2, 'Searches'], ['f', 'worker', 3, 2, 'Hourly counts'], ['g', 'nosql', 4, 2, 'counts']], e: ['ab', 'bc', 'cd', 'ce', 'ef', 'fg', 'fd'] },
    walk: ['Typing: the app waits for a ~100 ms pause before calling, and results are cached 60 s.', 'Lookup: prefix → top 5 in RAM, no computing.', 'Background: workers count searches hourly, build a new table and swap it.'],
    deep: [['Offensive queries slip into suggestions?', 'Filter with a blocklist while building, and keep an emergency removal path at the serving layer.'], ['Data too big for one machine?', 'Split by prefix. Don\'t split evenly by letter, since some letters are far busier than others: split by real load.'], ['How do you cut requests from the app?', 'Wait for a typing pause, drop stale requests on new keys, remember results in the browser.']],
  },
  {
    id: 'web-crawler', ic: 'M12 9a3 3 0 100 6 3 3 0 000-6zM9.500 10.500L4 7M9.500 13.500L4 17M14.500 10.500L20 7M14.500 13.500L20 17M11 9l-2-5M13 9l2-5M11 15l-2 5M13 15l2 5', name: 'Web crawler', level: 2, tests: 'URL queue, deduplication, politeness', brief: 'Design a crawler that downloads a billion web pages a month for a search index.',
    ask: [
      ['How many pages a month, kept how long?', 1, 'A billion pages a month, kept 5 years.'],
      ['HTML only, or images and PDFs too?', 1, 'HTML only.'],
      ['Do we re-fetch changed pages?', 1, 'Yes, visit frequently changing pages more often.'],
      ['Must we respect robots.txt?', 1, 'Required, and don\'t hammer any one site.'],
      ['How are search results displayed?', 0, 'That\'s a different system.'],
      ['What\'s the crawler\'s name?', 0, 'That can wait.'],
      ['Do we need a mobile app?', 0, 'There are no end users here.'],
    ],
    scope: { yes: ['Fetch HTML from seed URLs', 'Follow new links', 'Skip duplicate pages'], no: ['Search ranking', 'Download images and video'], quality: ['Be polite to each website', 'Resume after a machine dies, without starting over'] },
    est: { dau: 3.3e7, flat: 1, dauL: 'Pages fetched per day', per: 1, perL: 'Fetches per page', perMax: 5, ratio: 1, kb: 100, kbL: 'Size of one HTML page', quiz: { q: 'About 400 pages/s, each waiting a second on the network. Can one sequential downloader keep up?', a: ['No, it needs many parallel workers', 'Yes, since 400 pages a second is small', 'Yes, if the database is fast enough'], ok: 0, why: 'The time is mostly network waiting. You need ~400 fetches at once, spread over a few async machines.' } },
    api: ['Internal: take a batch of due URLs from the frontier', 'Internal: report done {url, status, content_hash, links[]}'], data: ['urls(url_hash primary key, host, last_fetch, next_fetch)', 'Compressed HTML pages in object storage', 'Bloom filter: seen URLs'],
    dataQuiz: { q: 'How do you check whether a URL was seen among tens of billions, using little RAM?', a: ['A Bloom filter, accepting a few errors', 'An array of all URLs, scanned one by one', 'Ask the website itself if we\'ve been there'], ok: 0, why: 'A Bloom filter saying "not seen" is always right, but "seen" is wrong about 1% of the time: you skip a few pages for only tens of GB of RAM.' },
    rubric: [
      need('queue', 'URL queue (frontier)', 'Each page yields 50 links. Where does the to-visit list live?', 'A URL queue, split by priority and by domain.', 'message-queue', 3), need('worker|svc', 'Page-fetching worker pool', 'Who downloads the pages?', 'Many workers running in parallel.', 'horizontal-scaling', 3), link('queue', 'worker|svc', 'Workers take URLs from the queue', 'How does a worker know what to fetch next?', 'Connect the queue to workers.', 'message-queue'),
      need('ext', 'External websites', 'Who does the crawler talk to out there?', 'Websites. Read robots.txt and wait between calls.', 'rate-limiting'), need('dns', 'Cached DNS', 'Every page needs an address lookup. What about 400 a second?', 'Keep your own DNS cache, or DNS becomes the bottleneck.', 'dns', 1), need('blob', 'HTML storage', 'Where do 100 TB of HTML a month go?', 'Object storage, compressed.', 'object-storage', 3), need('cache', 'Filter seen URLs', 'A links to B, B links back to A. How do you avoid looping?', 'A seen-URL set or Bloom filter in RAM.', 'caching', 2), need('nosql|sql', 'URL status ledger', 'After a restart, how do you know how far you got?', 'Store each URL\'s status and revisit schedule.', 'sharding'),
      flow([['queue'], ['worker', 'svc'], ['blob', 'nosql', 'sql']], 'URL queue → Fetch workers → HTML store and status ledger, new links back to the queue.')],
    waste: { ws: 'Fetch pages with plain HTTP.', cdn: 'We download, we don\'t serve.' },
    sample: { n: [['a', 'queue', 0, 1, 'URL frontier'], ['b', 'worker', 1, 1, 'Fetch pages'], ['c', 'dns', 1, 0, 'DNS cache'], ['d', 'ext', 2, 0, 'Websites'], ['e', 'blob', 2, 1, 'HTML storage'], ['f', 'queue', 2, 2, 'To parse'], ['g', 'worker', 1, 2, 'Extract links'], ['h', 'cache', 0, 2, 'Seen URLs'], ['i', 'nosql', 0, 0, 'URL status']], e: ['ab', 'bc', 'bd', 'be', 'bf', 'fg', 'gh', 'ga', 'ge', 'bi'] },
    walk: ['Fetch: a worker takes a due URL, resolves DNS from cache, downloads the HTML.', 'Save: compress into storage, record status and content hash.', 'Extract: unseen links go back to the frontier.'],
    deep: [['How do you stay polite to websites?', 'One sub-queue per domain with one worker, waits between calls, and reads robots.txt.'], ['A calendar\'s “next month” link goes on forever?', 'Cap depth and pages per domain, and detect repeating URL patterns.'], ['Many pages with identical content?', 'Compare content hashes. For near-duplicates use SimHash and keep one copy.']],
  },
  {
    id: 'rate-limiter', ic: 'M4 17a8 8 0 1116 0M12 17l4-6M4 17h2M18 17h2M12 9v1.500', name: 'Rate limiter', level: 1, tests: 'Shared counters, algorithms, failure behavior', brief: 'Design a rate limiter for an API on many machines: at most 100 calls per minute per customer.',
    ask: [
      ['Limit by what: IP, account or API key?', 1, 'By API key, or by IP for anonymous users.'],
      ['How many machines run the API?', 1, 'About 50 behind a load balancer.'],
      ['If the counter fails, block all or let all through?', 1, 'Let them through and raise an alarm. The API matters more.'],
      ['Are short bursts allowed?', 1, 'Yes, small bursts, as long as the average holds.'],
      ['Does the error message need an illustration?', 0, 'A 429 code is enough.'],
      ['Do we need a sign-up page?', 0, 'It already exists, out of scope.'],
      ['Which tool do I write tests with?', 0, 'Your choice, for later.'],
    ],
    scope: { yes: ['Count calls per customer', 'Return 429 when over', 'Change rules without deploying'], no: ['Usage-based billing', 'Network-level DDoS protection'], quality: ['Adds under 5 ms per request', 'Counts correctly across all machines'] },
    est: { dau: 1e6, per: 500, dauL: 'Customers calling the API daily', perL: 'Calls per customer', perMax: 5000, live: 1, kb: .1, kbL: 'Size of one counter', quiz: { q: '50 API machines each count in their own RAM. How many calls can a customer make?', a: ['Up to 50x the limit, so count in one place', 'Exactly the limit, since load is split evenly', 'Under the limit, since each call counts twice'], ok: 0, why: 'Each machine sees only its share. Count in Redis and all 50 look at one number.' } },
    api: ['Every request → 200 or 429', 'Header: Retry-After, X-RateLimit-Remaining', 'PUT /rules/{plan} {limit, window}'], data: ['Redis: bucket:{api_key} → {tokens_left, last_refill}, with TTL', 'rules(plan, limit, window) in SQL, cached at the gateway'],
    dataQuiz: { q: 'Which algorithm allows short bursts but holds the average?', a: ['Token bucket: refills steadily, one token a call', 'Fixed window: reset to zero at every new minute', 'Block for a full minute after every single call'], ok: 0, why: 'Fixed windows can be gamed at the edge: 100 calls at the end of one minute, 100 at the start of the next. A token bucket bursts only up to its size, so keep it small, say 20.' },
    rubric: [front[0], need('gw|lb', 'Block at the door', 'Block before or after the request reaches the service?', 'At the API gateway, or middleware that runs first in the API. Earlier is cheaper.', 'api-gateway', 3), need('cache', 'Shared counter', '50 machines each count alone. Is the total right?', 'Count in Redis with atomic commands and TTL.', 'rate-limiting', 3), link('gw|lb|svc', 'cache', 'Gateway asks the counter', 'Who reads and increments the counter?', 'Connect the gateway (or API with middleware) to Redis.', 'rate-limiting', 2), need('svc', 'Services behind it', 'Where do valid requests go next?', 'The protected services.', 'microservices', 1), need('sql|nosql', 'Rule store', 'Paying customers get 1,000 calls. Where does that rule live?', 'A rules table in the database, cached by the gateway.', 'database', 2), need('mon', 'Watch blocked calls', 'How do you know if real customers are blocked by mistake?', 'Track the 429 rate per customer and alert.', 'observability', 1), flow([['client'], ['gw', 'lb'], ['svc']], 'Users → Gateway or Load balancer → Service.')],
    waste: { blob: 'Counters are tiny, not files.', search: 'Nothing to search.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'gw', 1, 1, 'Gateway + limiter'], ['c', 'cache', 2, 0, 'Redis counter'], ['d', 'svc', 2, 1, 'API'], ['e', 'sql', 1, 2, 'Rules'], ['f', 'mon', 2, 2, '429 rate']], e: ['ab', 'bc', 'bd', 'be', 'bf'] },
    walk: ['At the door: the gateway takes the customer\'s token in Redis with one atomic command.', 'Tokens left: go on. None: return 429 with Retry-After.', 'Rules: change in the database, and the gateway reloads within seconds.'],
    deep: [['Two machines both read 1 token left?', 'Read and decrement must be one atomic step. Use a Lua script for token bucket, and INCR is enough for windows.'], ['Redis is slow or down?', 'Time out after a few ms and let it through, with a rough per-machine limit and an alert.'], ['With many regions worldwide, where do you count?', 'Count per region with a split quota, syncing periodically. Accept slight drift to keep latency low.']],
  },
];

// Bài mẫu → dữ liệu bảng trắng
/** tall: xoay dọc cho màn hình đứng, để chữ còn đọc được. */
export const sampleBoard = (p, tall) => ({ n: p.sample.n.map(([id, k, c, r, t]) => [id, k, tall ? r * 172 : c * 200, tall ? c * 112 : r * 118, t || KINDS[k].n]), e: p.sample.e.map(s => [s[0], s[1]]), p: [] });

const PASS = new Set(['lb', 'gw', 'dns']);
/** Chấm bảng vẽ theo rubric. Thuần: (đề, {n:[[id,kind,x,y,tên]], e:[[từ,tới]]}) → { score, items, warn }. */
export function grade(p, board) {
  const nodes = (board?.n || []).filter(n => n[1] !== 'note'), kind = new Map(nodes.map(n => [n[0], n[1]])), name = new Map(nodes.map(n => [n[0], n[4]]));
  const out = new Map(nodes.map(n => [n[0], []])), both = new Map(nodes.map(n => [n[0], []]));
  for (const [a, b] of board?.e || []) if (kind.has(a) && kind.has(b)) { out.get(a).push(b); both.get(a).push(b); both.get(b).push(a); }
  const of = ks => nodes.filter(n => ks.includes(n[1])).map(n => n[0]);
  const reach = (from, next, through) => { const seen = new Set(from), q = [...from], hit = new Set(); while (q.length) for (const y of next.get(q.pop())) { hit.add(y); if (!seen.has(y) && (!through || through.has(kind.get(y)))) { seen.add(y); q.push(y); } } return hit; };
  const test = r => {
    if (r.k) return of(r.k).length > 0 || !!r.alt && nodes.some(n => r.alt.test(n[4]));
    if (r.a) { const A = of(r.a), B = of(r.b), f = reach(A, out, PASS), g = reach(B, out, PASS); return B.some(id => f.has(id)) || A.some(id => g.has(id)); } // cùng treo dưới một load balancer không tính là nối nhau
    let cur = of(r.flow[0]);
    for (const g of r.flow.slice(1)) { const hit = reach(cur, out); cur = of(g).filter(id => hit.has(id)); }
    return cur.length > 0;
  };
  const items = p.rubric.map(r => ({ ...r, ok: test(r) })), all = items.reduce((s, r) => s + r.w, 0), got = items.reduce((s, r) => s + (r.ok ? r.w : 0), 0);
  const warn = [];
  for (const [a, b] of board?.e || []) { const x = kind.get(a), y = kind.get(b), o = x === 'client' ? y : y === 'client' ? x : null; if (['sql', 'nosql', 'cache', 'queue'].includes(o)) warn.push({ t: `Users connect straight to ${KINDS[o].n}. Who checks their permissions?`, pts: 8 }); }
  for (const k in p.waste) if (p.waste[k] && of([k]).length) warn.push({ t: `${KINDS[k].n} looks unnecessary: ${p.waste[k]}`, pts: 4 });
  for (const n of nodes) if (n[1] !== 'mon' && nodes.length > 1 && !both.get(n[0]).length) warn.push({ t: `The “${name.get(n[0])}” block isn't connected to anything.`, pts: 3 });
  for (const id of of(['queue'])) if (both.get(id).length === 1) warn.push({ t: `Queue “${name.get(id)}” has only one end. It needs someone putting in and someone taking out.`, pts: 4 });
  const minus = Math.min(20, warn.reduce((s, w) => s + w.pts, 0));
  return { score: Math.max(0, Math.round(100 * got / all) - (got ? minus : 0)), items, warn };
}
