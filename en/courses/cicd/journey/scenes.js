// Cảnh 3D cho từng sự cố trong ca trực đêm: mô hình phải kể đúng chuyện mà đề đang hỏi.
const BLUE = '#6d93b8', BAD = '#d9705a', BOX = '#cfa172', OK = '#4fa583';
const N = (k, x, z, o) => ({ k, x, z, ...o }), V = (nodes, links) => ({ only: [], nodes, links });
const L = (a, b, rate = 2, o) => [a, b, { rate, oneway: true, ...o }], J = (a, b) => L(a, b, 7, { jam: true }), S = (a, b, rate = 1) => L(a, b, rate, { slow: true });
const hot = (name, load) => ({ name, st: 'hot', ...(load && { load }) }), dead = name => ({ name, st: 'dead' }), good = name => ({ name, st: 'good' }), U = (n, name, x, z) => N('users', x, z, { n, ...(name && { name }) }), P = (n, name, x, z, o) => N('dev', x, z, { n, name, ...o });
export const SCENES = {
  boss2: [
    V({ d: P(1, 'Binh: tests green', -5, 0, { st: 'good' }), b: N('script', -1, 0), s: N('server', 3, 0, hot('Missing library')), u: U(4, '', 7, 0) }, [L('d', 'b', 1.5), L('b', 's', 1.5), ['u', 's', { rate: 3, jam: true }]]),
    V({ a: N('branch', -4, -3.6, hot('An\'s branch: 2 weeks')), b: N('branch', -4, 0, hot('Binh\'s: 2 weeks')), c: N('branch', -4, 3.6, hot('Your branch: 2 weeks')), r: N('repo', 1, 0, hot('Merge day')), t: N('test', 5, 0, hot('Red, but whose?')) }, [J('a', 'r'), J('b', 'r'), J('c', 'r'), L('r', 't', 2)]),
    V({ d: P(1, 'Direct push', -5, -2.4), r: N('repo', -.6, 0, hot('Main: red')), c: N('ci', 3.4, 0, hot('CI: already red')), g: P(6, 'Team stuck waiting', -5, 2.4) }, [L('d', 'r', 4, { color: BAD }), L('r', 'c', 2), S('r', 'g')]),
  ],
  boss3: [
    V({ d: P(6, '“Just rerun it”', -5.4, 0), c: N('ci', -1.2, 0), t: N('test', 3, 0, hot('Login: 9 green, 1 red')) }, [L('d', 'c', 3), L('c', 't', 3)]),
    V({ c: N('ci', -4, 0), b: N('build', 0, 0, hot('Same download as before')), l: N('lib', 0, -4.2, { name: 'Library registry' }), t: N('test', 4, 0) }, [L('c', 'b', 2), J('l', 'b'), S('b', 't')]),
    V({ d: P(9, 'Whole team just pushed', -7, 0), q: N('queue', -2.4, 0, { ...hot('40 minutes waiting'), n: 9, stuck: 1 }), c: N('ci', 2, 0, { name: 'One CI machine: 5 min run', load: 1 }) }, [J('d', 'q'), S('q', 'c')]),
    V({ d: P(1, 'Fixing one sum', -5, 0), b: N('build', -1, 0), t: N('test', 3.2, 0, hot('300 browser tests')) }, [L('d', 'b', 1), S('b', 't')]),
  ],
  boss4: [
    V({ r: N('repo', -4, 0), a: N('server', .8, -2.6, good('Server A: own build')), b: N('server', .8, 2.6, hot('Server B: own build')), u: U(6, 'Everyone sees their own', 5.2, 0) }, [L('r', 'a', 2), L('r', 'b', 2), ['u', 'a', { rate: 3 }], ['u', 'b', { rate: 3 }]]),
    V({ g: N('registry', -4.4, 0, good('v7: tested')), s: N('server', .2, 0, dead('Server: system lib missing')), u: U(5, '', 4.4, 0) }, [L('g', 's', 2, { color: BOX }), ['u', 's', { off: true }]]),
    V({ r: N('repo', -2.4, 0, hot('History has an API key')), t: N('thief', 1.8, 0, { name: 'Anyone can read it' }) }, [L('r', 't', 4, { color: '#e8b95a' })]),
    V({ g: N('registry', -5, 0), a: N('staging', -.2, -2.4, good('Staging: fine')), b: N('server', -.2, 2.4, hot('Production: 9 differences')), u: U(5, '', 4.2, 2.4) }, [L('g', 'a', 2, { color: BLUE }), L('g', 'b', 2, { color: BLUE }), ['u', 'b', { rate: 4, jam: true }]]),
  ],
  boss5: [
    V({ o: N('box', -4, -2.4, good('Previous version: fine')), n: N('box', -4, 2.4, hot('Just released')), s: N('server', .4, 0, hot('Can\'t log in')), u: U(9, '', 5, 0) }, [L('n', 's', 1.5, { color: BAD }), ['u', 's', { rate: 7, jam: true }]]),
    V({ a: N('server', -3.4, -2.4, good('New version')), b: N('server', -3.4, 2.4, hot('Old version: no such column')), d: N('db', 1.4, 0, { name: 'Orders: old column deleted' }) }, [['a', 'd', { rate: 3 }], ['b', 'd', { rate: 3, jam: true }]]),
    V({ g: N('registry', -4.6, 0, hot('150 changes at once')), s: N('server', .4, 0, hot('Broke, but which one?')), u: U(9, '', 4.8, 0) }, [J('g', 's'), ['u', 's', { rate: 4, jam: true }]]),
    V({ g: N('registry', -4.6, 0), b: N('button', -.4, 0, hot('Who pressed it?')), s: N('server', 3.6, 0, { name: 'Payment system' }) }, [L('g', 'b', 2, { color: BLUE }), L('b', 's', 2, { color: BLUE })]),
  ],
  boss6: [
    V({ a: U(9, 'New phones: fine', -4.6, -2.6), b: U(7, 'Old phones: all broken', -4.6, 2.6), l: N('lb', -.4, 0), s: N('cluster', 4, 0, hot('New version: 100% users')) }, [['a', 'l', { rate: 5 }], ['b', 'l', { rate: 5, jam: true }], ['l', 's', { rate: 8 }]]),
    V({ u: U(12, 'Home page broken', -4.6, 0), s: N('cluster', .2, 0, hot('New: 6 good, 1 bad')), g: N('registry', 5, 0) }, [['u', 's', { rate: 7, jam: true }], L('g', 's', 1, { color: BLUE })]),
    V({ u: U(12, '90 s of errors each time', -4.8, 0), ...Object.fromEntries([1, 2, 3].map(i => ['s' + i, N('server', 1, (i - 2) * 3.2, dead('Installing new version'))])) }, [1, 2, 3].map(i => ['u', 's' + i, { rate: 3 }])),
    V({ l: N('lb', -3.6, 0), a: N('cluster', 1.4, -2.6, { name: 'Old version: 95% users' }), b: N('cluster', 1.4, 2.6, hot('New version: sales halved')), d: P(2, 'Nobody watching', 6, 2.6) }, [['l', 'a', { rate: 8 }], ['l', 'b', { rate: .8 }]]),
  ],
  boss7: [
    V({ l: N('lib', -4.6, 0, hot('New hole announced')), c: N('ci', -.4, 0, { name: 'Do we use it? Which?' }), s: N('cluster', 4.2, 0, { name: 'Production' }) }, [L('l', 'c', 3, { color: BAD }), L('c', 's', 2, { color: BOX })]),
    V({ t: N('thief', -5, 0), c: N('ci', -1.4, 0, hot('Side project CI')), d: N('db', 3, -2.4, hot('Production database')), p: N('server', 3, 2.4, { name: 'Side project' }) }, [L('t', 'c', 3, { color: BAD }), L('c', 'd', 4, { color: '#e8b95a' }), L('c', 'p', 1)]),
    V({ c: N('ci', -5, 0, { name: 'CI: build v12' }), g: N('registry', -.4, 0, hot('Registry: v12, new insides')), s: N('cluster', 4.4, 0, { name: 'Production' }) }, [L('c', 'g', 2, { color: BOX }), L('g', 's', 2, { color: BAD })]),
  ],
  boss8: [
    V({ a: N('gate', -4, -2.6, good('An\'s: green')), b: N('gate', -4, 2.6, good('Binh\'s: green')), r: N('repo', .6, 0, hot('Main: red')), d: P(12, 'Whole company stuck', 5, 0) }, [L('a', 'r', 2, { color: OK }), L('b', 'r', 2, { color: OK }), J('r', 'd')]),
    V({ r: N('repo', -4.6, 0, { name: 'Git' }), a: N('cluster', .4, -2.6, good('Old cluster: hand tweaks')), b: N('cluster', .4, 2.6, hot('New cluster: exactly Git')), u: U(7, '', 5.6, 0) }, [L('r', 'b', 3), ['u', 'a', { rate: 4 }], ['u', 'b', { rate: 4, jam: true }]]),
    V({ d: P(5, 'Nobody dares merge', -5.6, 0), b: N('branch', -1.6, 0, hot('New payment: 6 weeks')), r: N('repo', 2.6, 0, { name: 'Main: 900 commits ahead' }) }, [L('d', 'b', 3), S('b', 'r', .4)]),
    V({ ...Object.fromEntries([1, 2, 3].map(i => ['c' + i, N('ci', -3.6, (i - 2) * 3.2, { name: 'CI machine ' + i, load: .15 })])), a: N('approve', 1.2, 0, { name: 'Waiting for approval: 2 days', st: 'warm' }), s: N('cluster', 5.6, 0, { name: 'Production' }) }, [...[1, 2, 3].map(i => L('c' + i, 'a', 2)), S('a', 's', .5)]),
  ],
};
