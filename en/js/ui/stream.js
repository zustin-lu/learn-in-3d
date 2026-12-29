// Phát video đã cắt nhỏ (HLS, fMP4). Cloudflare Pages không trả từng khúc của một file lớn nên phải cắt sẵn.
// Safari tự đọc được danh sách; trình duyệt khác thì tự tải từng khúc rồi ghép bằng MediaSource.
const AHEAD = 40, BEHIND = 60;
/** Gắn video vào thẻ el, trả về hàm dọn. onError: gọi khi không tải được. */
export function play(el, url, onError) {
  if (!window.MediaSource || !MediaSource.isTypeSupported('video/mp4; codecs="avc1.640028,mp4a.40.2"')) { el.src = url; return () => { el.removeAttribute('src'); el.load(); }; }
  const base = url.slice(0, url.lastIndexOf('/') + 1), ms = new MediaSource(), src = URL.createObjectURL(ms), stop = new AbortController(); let sb, segs = [], busy = false, dead = false, tries = 0;
  const get = async u => { const r = await fetch(u, { signal: stop.signal }); if (!r.ok) throw Error(r.status + ' ' + u); return r; };
  const op = f => new Promise((ok, no) => { sb.addEventListener('updateend', ok, { once: true }); try { f(); } catch (e) { sb.removeEventListener('updateend', ok); no(e); } });
  const has = t => { for (let i = 0; i < el.buffered.length; i++) if (el.buffered.start(i) <= t + .1 && el.buffered.end(i) > t + .3) return true; return false; };
  async function fill() { // lấy khúc gần nhất còn thiếu, từ chỗ đang xem tới AHEAD giây
    if (busy || dead || !sb || ms.readyState === 'closed') return; const now = el.currentTime, next = segs.find(s => s.at + s.d > now + .05 && s.at < now + AHEAD && !has(s.at + s.d / 2)); if (!next) return;
    busy = true;
    try {
      const data = await (await get(base + next.u)).arrayBuffer(); if (dead) return;
      try { await op(() => sb.appendBuffer(data)); } catch (e) { if (e.name !== 'QuotaExceededError') throw e; await op(() => sb.remove(0, Math.max(.1, el.currentTime - 5))); await op(() => sb.appendBuffer(data)); }
      tries = 0; if (el.buffered.length && el.buffered.start(0) < el.currentTime - BEHIND - 30) await op(() => sb.remove(0, el.currentTime - BEHIND));
      if (next === segs.at(-1) && ms.readyState === 'open' && !sb.updating) ms.endOfStream();
    } catch (e) { if (dead) return; if (++tries > 3) { console.error(e); return onError(); } await new Promise(r => setTimeout(r, 600 * tries)); } finally { busy = false; }
    fill();
  }
  ms.addEventListener('sourceopen', async () => {
    try {
      const [list, init] = await Promise.all([get(url).then(r => r.text()), get(base + 'init.mp4').then(r => r.arrayBuffer())]); let at = 0, d = 0;
      for (const l of list.split('\n')) { if (l.startsWith('#EXTINF:')) d = parseFloat(l.slice(8)); else if (l && l[0] !== '#') { segs.push({ u: l.trim(), at, d }); at += d; } }
      if (dead) return; ms.duration = at; sb = ms.addSourceBuffer('video/mp4; codecs="avc1.640028,mp4a.40.2"'); await op(() => sb.appendBuffer(init)); fill();
    } catch (e) { if (!dead) { console.error(e); onError(); } }
  }, { once: true });
  for (const n of ['timeupdate', 'seeking', 'waiting', 'play']) el.addEventListener(n, fill);
  el.src = src;
  return () => { dead = true; stop.abort(); for (const n of ['timeupdate', 'seeking', 'waiting', 'play']) el.removeEventListener(n, fill); el.removeAttribute('src'); el.load(); URL.revokeObjectURL(src); };
}
