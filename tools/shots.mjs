// Chụp ảnh nhỏ của sổ tay (480×300) và ảnh xem trước khi gửi liên kết (og.jpg, 1200×630), mỗi tiếng một bộ.
//   npm start, rồi: PLAYWRIGHT=<đường dẫn playwright> node tools/shots.mjs <khóa|home> <vi|en> [cổng] [khái niệm…]
// Ra courses/<khóa>/img/<tiếng>/. Cần Google Chrome và cwebp.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import './hook.mjs';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const [, , course, lang, port = 8080, ...only] = process.argv, out = path.resolve(import.meta.dirname, `../courses/${course}/img/${lang}`), at = `http://127.0.0.1:${port}/${lang}/${course === 'home' ? '' : course + '/'}`;
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--ignore-gpu-blocklist'] });
const open = async (width, height, deviceScaleFactor) => { const p = await (await b.newContext({ viewport: { width, height }, deviceScaleFactor, locale: lang === 'vi' ? 'vi-VN' : 'en-US' })).newPage(); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; }); return p; };
if (!only.length) { const p = await open(1200, 630, 1); await p.goto(at); await p.waitForFunction(() => window.__stage?.view); await p.waitForTimeout(2500); await p.screenshot({ path: out + '/og.jpg', type: 'jpeg', quality: 82 }); }
if (course !== 'home') {
  const { CONCEPTS } = await import(`../courses/${course}/concepts/index.js`), list = CONCEPTS.map(c => c.id).filter(id => !only.length || only.includes(id));
  // Ba trang chạy cùng lúc, mỗi trang một phần danh sách
  await Promise.all([0, 1, 2].map(async n => {
    const p = await open(480, 300, 2);
    for (const id of list.filter((_, i) => i % 3 === n)) {
      await p.goto(at + '#c-' + id); await p.reload(); await p.addStyleTag({ content: '.top,.panel,.hud,.nav,.labels,.other{display:none!important}.work,.view,.slot{position:fixed!important;inset:0;padding:0!important;border-radius:0!important}' });
      await p.waitForFunction(() => window.__stage?.view); await p.evaluate(() => window.__stage.resize()); await p.waitForTimeout(900);
      // Chụp lúc đã có lời giải: chọn mục thứ hai của công tắc (thường là "Có …"), rồi bấm nút đầu tiên để mô hình có chuyện mà chụp
      await p.evaluate(() => document.querySelectorAll('.ctrls .seg button')[1]?.click()); await p.waitForTimeout(900);
      await p.evaluate(() => document.querySelector('.ctrls .btn')?.click()); await p.waitForTimeout(3200);
      const f = `${out}/${id}.png`; await p.screenshot({ path: f }); execFileSync('cwebp', ['-quiet', '-q', '82', '-resize', '480', '300', f, '-o', `${out}/${id}.webp`]); rmSync(f);
    }
  }));
}
await b.close();
