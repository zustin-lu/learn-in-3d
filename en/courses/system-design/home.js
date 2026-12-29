// Bản đồ của khóa: trên tám đảo để những khối nào, mỗi chương dạy gì.
// [loại khối, x, z, cỡ, màu]
export const DECOR = [
  [['shop', 0, -.3, .92]],
  [['lb', -.95, .5, .8], ['server', .55, -.75, .85], ['server', 1.15, .75, .85]],
  [['db', .65, -.45, .95], ['cache', -.85, .55, .8]],
  [['cdn', -.75, -.45, 1.05], ['storage', .85, .55, .72]],
  [['queue', 0, .6, .72], ['worker', .2, -1, 1]],
  [['gateway', -.6, 0, .9], ['breaker', 1.05, .1, .8]],
  [['pay', -.15, -.5, .85], ['lock', 1.05, .95, .75]],
  [['cluster', -.4, -.5, .82], ['monitor', .8, .95, .75]],
];
export const GOAL = ['Website, server, database: the first three blocks of any system.', 'One machine can\'t carry it all. Add machines, then split the customers between them.', 'The database is the first to slow down. Find rows faster, ask it less, split it up.', 'Big photos go in their own storage, with copies close to customers.', 'Slow jobs go into a queue, and customers get an answer right away.', 'When one part breaks, the rest must keep running.', 'Money and data must never be wrong, even if a machine goes down halfway through.', 'Many teams, many places in the world, one system.'];
/** Thứ chuyển động riêng của khóa này trên bản đồ, trả về hàm chạy mỗi khung hình. */
export const flair = null;
