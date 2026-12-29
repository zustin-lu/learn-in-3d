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
export const GOAL = ['Đưa code tới tay khách, nhớ từng lần sửa, và để máy làm thay phần hay quên.', 'Nhiều người cùng sửa mà không giẫm lên nhau. Máy thử lại sau mỗi lần đẩy code.', 'CI phải nhanh và đáng tin, không thì ai cũng tìm cách lách.', 'Thứ đã thử phải đúng là thứ tới tay khách, trên máy nào cũng vậy.', 'Ra bản thành chuyện thường ngày, và lúc nào cũng có đường lùi.', 'Đổi bản không đóng cửa. Có lỗi thì chỉ vài người gặp, rồi máy tự lùi.', 'Dây chuyền cầm chìa vào tận tiệm thật, nên phải khóa cho kỹ.', 'Trăm đội cùng gộp code mỗi ngày mà nhánh chính vẫn xanh.'];
/** Thứ chuyển động riêng của khóa này trên bản đồ, trả về hàm chạy mỗi khung hình. */
export const flair = null;
