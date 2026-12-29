// Những chỗ khóa này khác khóa khác. Phần chung nằm ở js/.
import { COURSES } from '../list.js';
import { dec, big, toNum } from 'app/fmt.js';

const ms = v => v <= 0 ? '–' : v < 1000 ? Math.round(v) + ' ms' : dec(v / 1000) + ' s';
export const course = {
  ...COURSES.find(c => c.id === 'api-security'),
  right: 'Technical', // tên cột phải ở bảng "đời thường ↔ kỹ thuật"
  why: c => `what do you know about “${c.vi}”?`, // câu người phỏng vấn hỏi
  dead: d => d.k === 'users' ? '' : ' (broken)', // chữ thêm vào nhãn khi khối hỏng
  chapter: c => c.users,
  finish: 'You\'ve built an API that 1 million customers can rely on',
  search: 'Search: cookie, 401, charged twice…',
  first: ['request-response', 'tls', 'rest'], // ba khái niệm để khởi động khi chưa học gì
  warm: ['request-response:0', 'tls:0', 'rest:0', 'status-errors:0', 'validation:0'],
  // Bốn đồng hồ của hành trình. m: số liệu của bước, v: giá trị đang chạy, z: giá trị đích
  stats: [['kh', 'Calls/day'], ['ms', 'Answers in'], ['er', 'Failed calls'], ['lo', 'Open holes']],
  read: m => [toNum(m[0]), m[1], m[2], m[3]],
  show(set, v, z) { set('kh', big(v[0])); set('ms', ms(z[1] <= 0 ? 0 : v[1]), z[1] > 1000 ? 'bad' : z[1] > 400 ? 'warn' : ''); set('er', Math.round(v[2]) + '%', z[2] > 5 ? 'bad' : z[2] >= 1 ? 'warn' : ''); set('lo', Math.round(v[3]), z[3] > 0 ? 'bad' : 'good'); },
};
