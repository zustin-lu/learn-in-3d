// Những chỗ khóa này khác khóa khác. Phần chung nằm ở js/.
import { COURSES } from '../list.js';
import { dec } from 'app/fmt.js';

const DAY = 1440, num = v => dec(v, v < 10 ? 1 : 0), tone = (x, bad, warn) => x > bad ? 'bad' : x > warn ? 'warn' : '';
const span = v => v <= 0 ? '–' : v < 60 ? Math.round(v) + ' phút' : v < DAY ? num(v / 60) + ' giờ' : num(v / DAY) + ' ngày';
const often = v => v <= 0 ? '–' : v < 4 ? num(v) + '/tháng' : v < 20 ? num(v / 4) + '/tuần' : num(v / 20) + '/ngày'; // tháng 20 ngày làm việc
export const course = {
  ...COURSES.find(c => c.id === 'cicd'),
  right: 'CI/CD', // tên cột phải ở bảng "đời thường ↔ kỹ thuật"
  why: c => `vì sao chọn ${c.vi}?`, // câu người phỏng vấn hỏi
  dead: d => d.name ? '' : ' (đã tắt)', // chữ thêm vào nhãn khi khối hỏng
  chapter: c => `Đội giờ có ${c.users}`,
  finish: 'Bạn đã dựng xong dây chuyền cho 300 người',
  search: 'Tìm: docker, lộ mật khẩu, chậm…',
  first: ['manual-deploy', 'version-control', 'deploy-script'], // ba khái niệm để khởi động khi chưa học gì
  warm: ['manual-deploy:0', 'version-control:0', 'deploy-script:0', 'manual-deploy:1', 'version-control:1'],
  // Bốn đồng hồ của hành trình. m: số liệu của bước, v: giá trị đang chạy, z: giá trị đích
  stats: [['fq', 'Ra bản'], ['ld', 'Code tới khách'], ['cf', 'Bản bị hỏng'], ['rc', 'Khôi phục']],
  read: m => m,
  show(set, v, z) { set('fq', often(z[0] && v[0])); set('ld', span(z[1] && v[1]), tone(z[1], 7 * DAY - 1, DAY)); set('cf', Math.round(v[2]) + '%', tone(z[2], 20, 10)); set('rc', span(z[3] && v[3]), tone(z[3], DAY, 60)); },
};
