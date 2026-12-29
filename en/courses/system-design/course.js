// Những chỗ khóa này khác khóa khác. Phần chung nằm ở js/.
import { COURSES } from '../list.js';
import { dec, int, big, toNum } from 'app/fmt.js';

const ms = v => v <= 0 ? '–' : v < 1000 ? Math.round(v) + ' ms' : dec(v / 1000) + ' s';
export const course = {
  ...COURSES.find(c => c.id === 'system-design'),
  right: 'System', // tên cột phải ở bảng "đời thường ↔ kỹ thuật"
  why: c => `why choose “${c.vi}”?`, // câu người phỏng vấn hỏi
  dead: () => ' (down)', // chữ thêm vào nhãn khi khối hỏng
  chapter: c => `${c.users} customers`,
  finish: 'You\'ve built a system for 100 million customers',
  search: 'Search: redis, charged twice, slow…',
  first: ['client-server', 'dns', 'database'], // ba khái niệm để khởi động khi chưa học gì
  warm: ['client-server:0', 'dns:0', 'database:0', 'client-server:1', 'database:1'],
  // Bốn đồng hồ của hành trình. m: số liệu của bước, v: giá trị đang chạy, z: giá trị đích
  stats: [['kh', 'Customers'], ['ms', 'Latency'], ['er', 'Errors'], ['cp', 'Cost/month']],
  read: m => [toNum(m[0]), m[1], m[2], m[3]],
  show(set, v, z) { set('kh', big(v[0])); set('ms', ms(z[1] <= 0 ? 0 : v[1]), z[1] > 1000 ? 'bad' : z[1] > 400 ? 'warn' : ''); set('er', Math.round(v[2]) + '%', z[2] > 5 ? 'bad' : z[2] >= 1 ? 'warn' : ''); set('cp', '$' + int(v[3])); },
};
