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
export const GOAL = ['Trang web, server, database: ba khối đầu tiên của mọi hệ thống.', 'Một máy không gánh nổi. Thêm máy, rồi chia khách đều ra.', 'Database chậm trước tiên. Tìm nhanh hơn, hỏi ít hơn, chia nhỏ ra.', 'Ảnh nặng để kho riêng, và để gần nhà khách.', 'Việc nặng cho vào hàng đợi, trả lời khách ngay.', 'Một phần hỏng thì phần còn lại vẫn phải sống.', 'Tiền và dữ liệu không được sai, kể cả khi máy chết giữa chừng.', 'Nhiều đội, nhiều nơi trên thế giới, một hệ thống.'];
/** Thứ chuyển động riêng của khóa này trên bản đồ, trả về hàm chạy mỗi khung hình. */
export const flair = null;
