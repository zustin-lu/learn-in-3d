import { reduce } from 'app/three/stage.js';

// Bản đồ của khóa: trên tám đảo để những khối nào, mỗi chương dạy gì.
// [loại khối, x, z, cỡ, màu]
export const DECOR = [
  [['server', .78, -.55, .92], ['app', -.75, .15, .95]],
  [['limiter', .6, -.35, .88], ['idem', -.85, .55, .88]],
  [['door', .35, -.78, .86], ['partner', -.3, .82, .78]],
  [['gateway', -.62, -.05, .85], ['svc', .85, -.95, .8], ['svc', 1.05, .65, .8, '#f3dcae']],
  [['login', -.25, -.55, .98], ['second', .8, .88, .8]],
  [['owner', -.98, .3, .8], ['locker', .68, -.6, .84]],
  [['evil', .35, -.68, 1], ['attacker', -.6, .82, 1]],
  [['vault', -.2, -.62, 1], ['audit', .66, .86, .84]],
];
export const GOAL = ['Customers send slips, the server answers. The road is sealed, names are clear, bad slips come right back.', 'Long lists, dropped connections, many people editing at once. The API has to take it all.', 'Other people have built on your API. Think of them before you change anything.', 'The app, the web and 12 services ask in 12 ways. Pick the right way to talk for each one.', 'Passwords, wristbands, tickets, a second lock: know for sure who\'s knocking.', 'Even when you know who it is, ask: which lockers may this person open?', 'The five most common tricks on the web, and how to stop each one.', 'Keys, records, checking the people inside too, and thinking like a thief before one comes.'];
/** Thứ chuyển động riêng của khóa này trên bản đồ, trả về hàm chạy mỗi khung hình. */
// Tờ phiếu đi vòng mép trước từng đảo: góc vào, góc ra (độ), 90 là mép gần người xem. Khối đầu tiên của mỗi đảo nhảy lên khi phiếu tới.
const ARC = [[150, 0], [180, 0], [180, 0], [180, -90], [90, 180], [0, 180], [0, 180], [0, 90]];
export function flair(k, SPOT, gates) {
  const C = k.C, note = k.envelope(C.yellow); note.children[0].castShadow = false; let u = 0, last = -1;
  const road = k.path(ARC.flatMap(([a, b], i) => { const [x, z] = SPOT(i), n = Math.abs(b - a) / 30; return Array.from({ length: n + 1 }, (_, j) => { const q = (a + (b - a) * j / n) * Math.PI / 180; return [x + Math.cos(q) * 1.95, .72, z + Math.sin(q) * 1.95]; }); }));
  return (dt, t) => {
    u = (u + (reduce ? 0 : dt) * 1.7 / road.len) % 1; road.at(u, note.position); note.position.y += Math.sin(t * 5) * .06; note.rotation.set(0, -.2, Math.sin(t * 2.5) * .12);
    const i = ARC.findIndex((_, j) => Math.hypot(note.position.x - SPOT(j)[0], note.position.z - SPOT(j)[1] - 1.95) < .15);
    if (i >= 0 && i !== last) { last = i; k.hop(gates[i], { y: .36 }, .3, 420); k.puff([note.position.x, 1, note.position.z], { n: 8, color: [C.yellow, C.mint, C.white], up: 1.8, spread: 1, size: .07 }); }
  };
}
