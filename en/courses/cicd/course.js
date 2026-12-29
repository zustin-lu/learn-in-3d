// Những chỗ khóa này khác khóa khác. Phần chung nằm ở js/.
import { COURSES } from '../list.js';
import { dec } from 'app/fmt.js';

const DAY = 1440, num = v => dec(v, v < 10 ? 1 : 0), tone = (x, bad, warn) => x > bad ? 'bad' : x > warn ? 'warn' : '';
const span = v => v <= 0 ? '–' : v < 60 ? Math.round(v) + ' min' : v < DAY ? num(v / 60) + ' h' : num(v / DAY) + ' d';
const often = v => v <= 0 ? '–' : v < 4 ? num(v) + '/month' : v < 20 ? num(v / 4) + '/week' : num(v / 20) + '/day'; // tháng 20 ngày làm việc
export const course = {
  ...COURSES.find(c => c.id === 'cicd'),
  right: 'CI/CD', // tên cột phải ở bảng "đời thường ↔ kỹ thuật"
  why: c => `why ${c.vi}?`, // câu người phỏng vấn hỏi
  dead: d => d.name ? '' : ' (off)', // chữ thêm vào nhãn khi khối hỏng
  chapter: c => `The team now has ${c.users}`,
  finish: 'You\'ve built a pipeline for 300 people',
  search: 'Search: docker, leaked password, slow…',
  first: ['manual-deploy', 'version-control', 'deploy-script'], // ba khái niệm để khởi động khi chưa học gì
  warm: ['manual-deploy:0', 'version-control:0', 'deploy-script:0', 'manual-deploy:1', 'version-control:1'],
  // Bốn đồng hồ của hành trình. m: số liệu của bước, v: giá trị đang chạy, z: giá trị đích
  stats: [['fq', 'Releases'], ['ld', 'Code to customers'], ['cf', 'Bad releases'], ['rc', 'Recovery']],
  read: m => m,
  show(set, v, z) { set('fq', often(z[0] && v[0])); set('ld', span(z[1] && v[1]), tone(z[1], 7 * DAY - 1, DAY)); set('cf', Math.round(v[2]) + '%', tone(z[2], 20, 10)); set('rc', span(z[3] && v[3]), tone(z[3], DAY, 60)); },
};
