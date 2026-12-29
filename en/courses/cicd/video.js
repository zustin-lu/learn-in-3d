// Sinh bởi tools/video/pack.py. sec: video dài bao nhiêu giây, at: mỗi chương bắt đầu ở giây nào. Chưa có video thì null.
const V = {"vi": {"sec": 425, "at": [0, 64.6, 145.1, 166.6, 216.1, 273.1, 325.6, 344.6]}, "en": {"sec": 492, "at": [0, 72.5, 168.8, 193.0, 248.0, 313.7, 378.8, 400.9]}};
export const VIDEO = V[globalThis.document?.documentElement.lang] || null;
