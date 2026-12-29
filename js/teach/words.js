// Soi lời kể: chỗ nào người học dùng từ khó thì bé Na hỏi lại.
import { HARD } from 'course/teach/roots.js';

const WORDS = Object.entries(HARD).flatMap(([ws, easy]) => ws.split(', ').map(w => [w, easy]));
const flat = t => ` ${t.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
/** Những từ khó có trong lời kể: [[từ, cách nói dễ]], mỗi nghĩa một lần, theo thứ tự xuất hiện. */
export function hard(text) {
  const t = flat(text), seen = new Set();
  return WORDS.map(([w, e]) => [w, e, t.indexOf(` ${w} `)]).filter(x => x[2] >= 0).sort((a, b) => a[2] - b[2]).filter(([, e]) => !seen.has(e) && seen.add(e)).map(([w, e]) => [w, e]);
}
export const words = t => t.trim() ? t.trim().split(/\s+/).length : 0;
