// Kịch bản hành trình: tám chương, mỗi chương một file. Chương nào cũng tự dựng lại sơ đồ của mình ở bước đầu.
// m: [lượt gọi mỗi ngày, ms trả lời, % gọi hỏng, số lỗ hở đã biết]
import * as c1 from './ch1.js';
import * as c2 from './ch2.js';
import * as c3 from './ch3.js';
import * as c4 from './ch4.js';
import * as c5 from './ch5.js';
import * as c6 from './ch6.js';
import * as c7 from './ch7.js';
import * as c8 from './ch8.js';
export const CHAPTER_FILES = [c1, c2, c3, c4, c5, c6, c7, c8];
export const STEPS = CHAPTER_FILES.flatMap(c => c.steps);
STEPS.forEach((s, i) => { s.i = i; });
