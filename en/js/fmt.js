// Số theo kiểu của từng ngôn ngữ: 1.000 và 0,5 ở tiếng Việt, 1,000 và 0.5 ở tiếng Anh.
export const dec = (v, d = 1) => v.toLocaleString('en', { maximumFractionDigits: d });
export const int = v => Math.round(v).toLocaleString('en');
export const big = v => v >= 1e6 ? dec(v / 1e6, v < 1e7 ? 1 : 0) + ' million' : int(v);
/** '10.000' hay '10,000' đều ra 10000. */
export const toNum = s => typeof s === 'number' ? s : +String(s).replace(/[.,]/g, '');
