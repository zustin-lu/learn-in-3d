// Chọn ngôn ngữ: đã tự chọn thì theo đó; không thì theo ngôn ngữ trình duyệt; máy cài tiếng Anh nhưng đang ở Việt Nam thì vẫn ra tiếng Việt.
export const LANGS = { vi: 'Tiếng Việt', en: 'English' };
const KEY = 'xuong:lang';
export const saved = () => { try { const l = localStorage.getItem(KEY); return LANGS[l] ? l : null; } catch { return null; } };
export function detect(langs = navigator.languages || [navigator.language || ''], zone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
  return langs.some(l => /^vi\b/i.test(l)) || /^Asia\/(Ho_Chi_Minh|Saigon)$/.test(zone || '') ? 'vi' : 'en';
}
export const here = () => document.documentElement.lang;
/** Cùng trang, ngôn ngữ kia: /vi/cicd/#lab ↔ /en/cicd/#lab */
export const twin = (l, path = location.pathname) => path.replace(/\/(vi|en)(\/|$)/, `/${l}$2`);
export function choose(l) { try { localStorage.setItem(KEY, l); } catch { /* chế độ riêng tư */ } if (l !== here()) location.href = twin(l) + location.hash; }
