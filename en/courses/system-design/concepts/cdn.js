// Quả địa cầu: máy gốc ở Mỹ, khách ở châu Á, các kho nhỏ (edge) đặt gần khách.
// Đường bờ biển vẽ tay rất thô [kinh độ, vĩ độ], đủ để nhận ra các châu lục.
const LAND = `-9 37,-9 43,-2 43,-1 46,-4 48,2 51,8 54,12 54,20 55,24 58,30 60,34 64,40 65,44 68,60 69,70 73,85 74,105 77,115 74,140 73,160 70,180 69,178 64,165 60,162 56,157 51,155 58,142 59,136 54,141 50,135 43,130 42,129 36,126 35,125 39,121 39,119 35,122 31,118 24,110 21,106 20,109 13,105 9,100 13,103 2,100 6,98 15,92 22,87 21,80 15,78 8,73 18,70 22,62 25,57 26,59 22,52 16,44 13,39 21,34 28,35 36,28 37,26 40,23 37,19 41,13 45,18 40,16 38,10 44,3 43,-1 38,-6 36
5 59,11 59,17 57,19 63,24 66,30 70,25 71,14 67,5 62
-6 35,10 37,20 32,32 31,35 28,43 12,51 11,40 -5,40 -16,35 -24,31 -30,20 -35,15 -27,12 -17,13 -8,9 0,9 4,4 6,-8 4,-17 14,-16 23,-9 31
-168 66,-160 71,-140 70,-125 70,-110 68,-95 69,-85 69,-94 60,-82 55,-79 52,-77 58,-70 61,-64 59,-56 52,-65 48,-66 44,-70 42,-75 38,-76 35,-81 31,-80 25,-83 29,-90 30,-97 27,-97 21,-91 18,-87 21,-88 16,-83 14,-82 9,-78 8,-85 11,-95 16,-105 20,-113 30,-117 33,-124 40,-124 48,-132 55,-150 60,-162 56,-158 60,-166 62
-55 60,-45 60,-22 70,-20 80,-45 83,-65 80,-55 70
-78 8,-72 12,-60 9,-50 0,-35 -6,-39 -17,-48 -26,-57 -36,-65 -42,-68 -53,-74 -50,-73 -38,-70 -20,-78 -12,-81 -4,-78 2
114 -22,122 -18,130 -12,136 -12,139 -17,142 -11,146 -19,153 -26,150 -37,144 -38,137 -34,130 -32,118 -35,115 -33
130 32,136 34,141 36,142 43,145 44,141 45,139 40,133 35
109 1,117 7,119 1,115 -4,110 -2
95 5,104 -3,106 -6,100 0
105 -6,114 -7,114 -8,106 -8
131 -1,141 -3,150 -10,143 -9,137 -5
120 18,122 14,126 7,122 8,120 14
173 -35,178 -38,170 -46,167 -46,174 -41
-5 50,1 52,-2 57,-5 58,-3 54
44 -17,50 -14,47 -25,43 -23
-180 -75,-60 -72,0 -70,90 -67,180 -75,180 -90,-180 -90`.split('\n').map(l => l.split(',').map(p => p.split(' ').map(Number)));

export default {
  real: 'A warehouse near home',
  map: [['Main warehouse far away', 'Origin (main server)'], ['Small store near you', 'Edge (CDN location)'], ['The local store has it', 'Cache hit at the edge'], ['Tell stores to drop old stock', 'Purge / rename the file']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The toy is all the way in America, and shipping takes forever. So a store near your home keeps a few in stock. Go there and you get it right away.',
  kid: ['Why not just make the computer run faster?',
    ['The delay comes from distance, not the computer. So you move it closer.', '“Even if I run super fast, I can\'t get to America in time!”'],
    ['Because latency depends on physical distance, so you need edges near users.', '“What\'s latency?” Correct, but Na can\'t follow. Just say: a long road takes a long time.'],
    ['Because faster computers get too hot, so people slow them down on purpose.', '“So buy a fan for it?” No. The computer is already fast. Only the road is long.']],
  gaps: [
    ['What if the local store doesn\'t have what you need yet?', 'The store gets it from the main warehouse once, then keeps it for the next person.', 'Pick “With CDN”, then press “Load image” twice.'],
    ['What if the warehouse changes to a new design?', 'The stores still have the old one. Tell them to toss it, or give the new one a new name.', 'Press “Edit original”, then “Load image”.'],
    ['Can I leave my shopping cart there?', 'Better not. Every cart is different, so nobody else can use a copy of yours.'],
  ],
  when: ['Users in many countries or far from the origin', 'Images, video, CSS, JS: the same for everyone', 'Downloads spike during an event'],
  cost: ['After you edit the original, edges serve the old one for a while', 'Personal pages can hardly be cached', 'You pay for the data sent out'],
  numbers: [['Vietnam to the US and back', '~200 ms'], ['To a nearby edge', '~20–40 ms']],
  say: 'With users in Asia and the origin in the US, each round trip takes about 200 ms. I put a CDN in front of static files, with a hash in each file name, so I can cache for a long time and still ship new versions right away.',
  deep: [
    ['How do you update a file without serving the old one?', 'Put a content hash in the file name (app.3f9a.js) and cache it for a long time. New content means a new name, so no purge needed.'],
    ['Pull CDN vs push CDN?', 'Pull: the edge fetches from the origin the first time someone asks. Push: you upload files ahead of time. Most use pull because it\'s simple.'],
    ['How does a CDN help dynamic content?', 'Users do the TLS handshake with a nearby edge, which reaches the origin over good routes on open connections. It also absorbs DDoS.'],
  ],
  quiz: [
    { q: 'You just changed logo.png on the origin, but users still see the old one. What\'s the most reliable fix?', a: ['Ask every user to clear their browser cache', 'Name the file by content, like logo.8c1f.png', 'Turn the CDN off for a day so it forgets'], ok: 1, why: 'A new name is a new cache key, so no edge has an old copy under it.' },
    { q: 'Which content suits a CDN best?', a: ['Each user\'s private wallet balance', 'Each customer\'s unfinished cart', 'Product photos that are the same for all'], ok: 2, why: 'One file for everyone, read a lot, rarely changed: a very high hit rate.' },
    { q: 'The first user in Sydney loads an image via a pull CDN. What happens?', a: ['The edge fetches from the origin, fast after that', 'It\'s fast, since every edge already has it', 'The user must pick the nearest server'], ok: 0, why: 'The first request is a miss and still slow. From the second one on, the edge answers right away.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, R = 2.35, CY = 3.05, FACE = 158;
    // Quả cầu có đế như trên bàn học
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const x = cv.getContext('2d'), px = (lo, la) => [(lo + 180) / 360 * 1024, (90 - la) / 180 * 512];
    x.fillStyle = '#8ccbf2'; x.fillRect(0, 0, 1024, 512); x.strokeStyle = '#ffffff55'; x.lineWidth = 1.5; for (let a = -150; a < 180; a += 30) { x.beginPath(); x.moveTo(...px(a, 90)); x.lineTo(...px(a, -90)); x.stroke(); } for (let a = -60; a < 90; a += 30) { x.beginPath(); x.moveTo(...px(-180, a)); x.lineTo(...px(180, a)); x.stroke(); }
    x.lineJoin = 'round'; for (const [w, c] of [[11, '#c9e8fa'], [5, '#45b27c']]) { x.strokeStyle = x.fillStyle = c; x.lineWidth = w; for (const L of LAND) { x.beginPath(); L.forEach((p, i) => (i ? x.lineTo(...px(...p)) : x.moveTo(...px(...p)))); x.closePath(); x.stroke(); x.fill(); } }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const globe = new THREE.Mesh(new THREE.SphereGeometry(R, 56, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: .6 })); globe.castShadow = globe.receiveShadow = true; globe.position.y = CY; globe.rotation.y = -(FACE + 90) * Math.PI / 180; k.root.add(globe);
    k.build([[G.cyl(1.25, 1.4, .2, 40), C.woodDark, 0, .1, 0], [G.cyl(.95, 1.15, .12, 40), C.wood, 0, .26, 0], [G.cyl(.11, .16, .5, 20), C.yellow, 0, .5, 0, { f: 'metal' }], [G.torus(R + .14, .05, Math.PI), C.yellow, 0, CY, 0, { rz: -Math.PI / 2, ry: Math.PI, f: 'metal' }]]);
    // Điểm trên mặt cầu, đã xoay sẵn để Thái Bình Dương quay về phía người xem
    const P = (la, lo, h = 0) => { const t = (90 - la) * Math.PI / 180, a = (lo - FACE) * Math.PI / 180, r = R + h; return new THREE.Vector3(Math.sin(t) * Math.sin(a) * r, CY + Math.cos(t) * r, Math.sin(t) * Math.cos(a) * r); };
    const up = new THREE.Vector3(0, 1, 0), stand = (o, la, lo, s) => { const p = P(la, lo); o.position.copy(p); o.quaternion.setFromUnitVectors(up, p.clone().sub(globe.position).normalize()); o.scale.setScalar(s); return o; };
    const arc = (a, b, lift) => { const u = P(...a).sub(globe.position).normalize(), v = P(...b).sub(globe.position).normalize(), w = u.angleTo(v), pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16, q = u.clone().multiplyScalar(Math.sin((1 - t) * w) / Math.sin(w)).addScaledVector(v, Math.sin(t * w) / Math.sin(w)); pts.push(q.multiplyScalar(R + .18 + Math.sin(t * Math.PI) * lift).add(globe.position).toArray()); } return k.path(pts, { tension: .5 }); };
    const ORG = [39, -121], SITE = [
      { n: 'Vietnam', e: 'Singapore edge', u: [15, 108], g: [1, 104], far: 200, near: 35, c: C.red },
      { n: 'Japan', e: 'Tokyo edge', u: [43, 142], g: [34, 137], far: 120, near: 10, c: C.orange },
      { n: 'Australia', e: 'Sydney edge', u: [-22, 134], g: [-34, 150], far: 170, near: 25, c: C.purple },
    ];
    const org = stand(k.server({ h: 1.5 }), ...ORG, .62);
    for (const s of SITE) { s.p = stand(k.person(s.c), ...s.u, .66); s.o = stand(k.server({ w: .9, h: .8, color: C.yellow }), ...s.g, .5); s.far$ = arc(s.u, ORG, .75); s.near$ = arc(s.u, s.g, .28); s.back$ = arc(s.g, ORG, .75); s.lines = [k.pipe(s.far$, { r: .026, color: C.orange }), k.pipe(s.near$, { r: .035, color: C.mint })]; s.t = k.label(s.p, s.n, { y: .78 }); s.tag = k.explain(s.o, s.e, () => s.has ? 'already has a copy and serves people nearby right away.' : 'doesn\'t have the file yet, so the first request goes to the origin.', { y: -.8, tone: 'yel' }); }
    const orgL = k.explain(org, 'Origin (USA)', 'holds the real copy, in the US. The farther you are, the longer you wait.', { y: .95 });

    let on = false, cur = 0, hits = 0, old = false;
    const show = () => { SITE.forEach((s, i) => { const me = i === cur; s.p.visible = me; s.t.show(me); s.o.visible = on; s.tag.show(on && me); s.lines[0].visible = me && !on; s.lines[1].visible = me && on; k.state(s.o, s.has ? 'good' : null); }); k.stat('org', hits); };
    const clear = () => { SITE.forEach(s => { s.has = false; }); old = false; hits = 0; k.stat('ms', '–'); k.stat('edge', on ? 'not yet' : 'none'); show(); };
    const trip = async (path, ms, back) => { const v = path.len / (ms / 1000); if (!back) return k.send(path, { speed: v, color: C.navy, size: .1 }); return k.send(path, { speed: v, color: C.yellow, size: .19, rev: true }); };
    const clock = (to, ms, tone) => k.tween(ms, t => k.stat('ms', Math.round(to * t) + ' ms', tone), k.ease.lin);
    const load = () => k.run(async () => {
      show(); const s = SITE[cur];
      if (!on) { k.note(`A user in ${s.n} asks for an image stored in America…`); clock(s.far, 3000, 'bad'); await trip(s.far$, 1500); hits++; show(); k.puff(org, { n: 8, color: C.white }); await trip(s.far$, 1500, true); k.note(`Each file takes ~${s.far} ms round trip. A page with 30 files makes you feel it.`, 'bad'); return; }
      if (s.has) { k.stat('edge', s.old ? 'old copy' : 'HIT', s.old ? 'bad' : 'good'); clock(s.near, 700, 'good'); await trip(s.near$, 350); await trip(s.near$, 350, true); k.puff(s.p, { n: 10, color: C.mint }); k.note(s.old ? 'Fast, but it\'s the old image. Purge it or rename it.' : `Already at the edge: ~${s.near} ms, and the origin never knows.`, s.old ? 'bad' : 'good'); return; }
      k.stat('edge', 'MISS', 'warn'); k.note('Not on the edge yet, so fetch it once from the origin…'); clock(s.far + s.near, 2900, 'bad'); await trip(s.near$, 350); await trip(s.back$, 1100); hits++; show(); await trip(s.back$, 1100, true); s.has = true; s.old = false; k.stat('edge', 'stored', 'good'); show(); await trip(s.near$, 350, true); k.note('The first load is still slow, but the edge now keeps a copy. Load again.', 'good');
    });
    const edit = () => k.run(async () => { show(); k.puff(org, { n: 14, color: C.pink }); if (on && SITE.some(s => s.has)) { old = !old; if (old) SITE.forEach(s => { s.old = s.has; }); if (old) k.note('The original changed, but the edge keeps the old copy until it expires. Load it, then press again to purge.', 'bad'); else { SITE.forEach(s => { s.has = false; }); k.stat('edge', 'purged'); show(); k.note('Purge: every edge drops the old copy, so the next load gets the new one.', 'good'); } } else k.note(on ? 'No edge has the image yet, so nobody sees an old one. Load it first.' : 'No CDN: everyone sees the new image at once, but always waits longer.'); });
    clear();

    return {
      fit: { center: [0, 2.95, 0], box: [5.6, 5.8, 3.2], az: 0, pol: 1.28, tall: { center: [0, 3.1, 0], box: [5.4, 5.9, 3] } },
      stats: [['ms', 'Round trip'], ['edge', 'Edge'], ['org', 'Origin trips']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'No CDN'], ['on', 'With CDN']], value: 'off' },
        { type: 'btn', id: 'load', label: 'Load image', main: true },
        { type: 'btn', id: 'who', label: 'Another user' },
        { type: 'btn', id: 'edit', label: 'Edit original' },
      ],
      hello: 'Press “Load image” and watch the distance, then turn on the CDN and load twice.',
      on(id, v) { if (id === 'mode') { on = v === 'on'; k.run(async () => clear()); k.note(on ? 'Small stores now sit near users. Load the image twice and watch.' : 'Every user has to ask the origin in the US.'); } if (id === 'load') load(); if (id === 'edit') edit(); if (id === 'who') { cur = (cur + 1) % 3; k.run(async () => { show(); k.stat('ms', '–'); if (on) k.stat('edge', SITE[cur].has ? 'stored' : 'not yet'); k.note(`Now you're a user in ${SITE[cur].n}.`); }); } },
    };
  },
};
