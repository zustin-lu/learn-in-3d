// Bản đồ của khóa: trên tám đảo để những khối nào, mỗi chương dạy gì.
// [loại khối, x, z, cỡ, màu]
export const DECOR = [
  [['dev', -.75, .45, .85], ['server', .85, -.45, .85]],
  [['repo', -.85, -.35, .85], ['ci', .75, .35, .85]],
  [['test', -.8, .5, .8], ['cache', .85, -.45, .8]],
  [['image', 0, .75, .72], ['vault', .3, -.85, .8]],
  [['button', -.8, .4, .85], ['db', .8, -.45, .8]],
  [['cluster', -.1, -.7, .72], ['flag', .7, .95, .75]],
  [['scan', -.1, -.6, .74], ['seal', .8, .95, .75]],
  [['queue', 0, .85, .66], ['dash', .1, -.75, .82]],
];
export const GOAL = ['Get code to customers, remember every change, and let a machine do the parts people forget.', 'Many people change the same code without stepping on each other. A machine tests it again after every push.', 'CI has to be fast and trustworthy, or everyone finds a way around it.', 'What you tested must be exactly what customers get, on any machine.', 'Releases become an everyday thing, and there\'s always a way back.', 'Change versions without closing the shop. If there\'s a bug, only a few people meet it, and the machine rolls back by itself.', 'The pipeline holds the keys to the real shop, so lock it up well.', 'A hundred teams merge code every day and the main branch stays green.'];
/** Thứ chuyển động riêng của khóa này trên bản đồ, trả về hàm chạy mỗi khung hình. */
export const flair = null;
