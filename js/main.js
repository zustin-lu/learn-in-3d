import { html, render, useState, useEffect, useStore, Icon, cx, go, Ask } from './ui/bits.js';
import { byId } from './concepts/index.js';
import { S, level, streak, update } from './store.js';
import { Concept } from './ui/concept.js';

const lazy = (imp, name) => { let C; return p => { const [, f] = useState(0), [e, setE] = useState(false); useEffect(() => { if (!C) imp().then(m => { C = m[name]; f(1); }, x => { console.error(x); setE(true); }); }, []); return C ? html`<${C} ...${p} />` : html`<div class="page"><p class="boot">${e ? 'Không tải được phần này. Kiểm tra mạng rồi mở lại.' : 'Đang tải…'}</p></div>`; }; };
const Home = lazy(() => import('./ui/home.js'), 'Home');
const Journey = lazy(() => import('./journey/journey.js'), 'Journey');
const Codex = lazy(() => import('./ui/codex.js'), 'Codex');
const Review = lazy(() => import('./review/review.js'), 'Review');
const Lab = lazy(() => import('./lab/lab.js'), 'Lab');
const Interview = lazy(() => import('./interview/interview.js'), 'Interview');

const NAV = [['trang-chu', 'Bản đồ', 'map'], ['hanh-trinh', 'Hành trình', 'play'], ['so-tay', 'Sổ tay', 'book'], ['on-tap', 'Ôn tập', 'cards'], ['lab', 'Lab', 'lab'], ['phong-van', 'Phỏng vấn', 'board']];
const route = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch { /* hash hỏng */ } return h || 'trang-chu'; };

function App() {
  const s = useStore(), [r, setR] = useState(route()), [fromJ, setFromJ] = useState(() => !!history.state?.j && route().startsWith('kn-')), [menu, setMenu] = useState(false), [wipe, setWipe] = useState(false);
  useEffect(() => { let was = route(), j = !!history.state?.j; const f = () => { const n = route(); j = n.startsWith('kn-') && (was === 'hanh-trinh' || j); if (j) history.replaceState({ j }, ''); setFromJ(j); was = n; setR(n); setMenu(false); scrollTo(0, 0); requestAnimationFrame(() => { const m = document.querySelector('main'); if (m) { m.tabIndex = -1; m.focus({ preventScroll: true }); } }); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const lv = level(s.xp), days = streak(s.days), due = Object.values(s.srs).filter(c => c.due <= Date.now()).length;
  const [kn, start] = r.slice(3).split('/'), cid = r.startsWith('kn-') && Object.hasOwn(byId, kn) ? kn : null, tab = cid ? 'so-tay' : NAV.some(n => n[0] === r) ? r : 'trang-chu';
  useEffect(() => { document.title = (cid ? byId[cid].vi : NAV.find(n => n[0] === tab)[1]) + ' · Xưởng hệ thống'; }, [cid, tab]);
  useEffect(() => { if (!menu) return; const f = e => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.me')) setMenu(false); }; addEventListener('keydown', f); addEventListener('pointerdown', f); return () => { removeEventListener('keydown', f); removeEventListener('pointerdown', f); }; }, [menu]);
  const View = { 'trang-chu': Home, 'hanh-trinh': Journey, 'so-tay': Codex, 'on-tap': Review, lab: Lab, 'phong-van': Interview }[tab];
  return html`<header class="top"><a class="brand" href="#trang-chu"><${Icon} n="map" s=${22} />Xưởng hệ thống</a>
    <nav class="nav" aria-label="Các mục">${NAV.map(([id, t, ic]) => html`<a key=${id} href=${'#' + id} aria-current=${tab === id ? 'page' : null}><${Icon} n=${ic} s=${19} /><span>${t}</span>${id === 'on-tap' && due > 0 && html`<i class="dot" aria-label=${due + ' thẻ tới hạn'}>${due > 99 ? '99+' : due}</i>`}</a>`)}</nav>
    <div class="me"><button class="lvl" onClick=${() => setMenu(!menu)} aria-expanded=${menu} aria-label=${`Cấp ${lv.name}, ${s.xp} điểm${days > 0 ? `, chuỗi ${days} ngày` : ''}. Mở cài đặt`}>${days > 0 && html`<span class="fire"><${Icon} n="fire" s=${17} />${days}</span>`}<span class="ring" style=${`--p:${lv.pct}`}><b>${lv.i + 1}</b></span><span class="lname">${lv.name}</span></button>
    ${menu && html`<div class="menu"><p><b>${lv.name}</b>, ${s.xp} điểm. ${lv.next ? `Còn ${lv.next[0] - s.xp} điểm nữa lên ${lv.next[1]}.` : 'Bạn đã ở cấp cao nhất.'}</p>
      <label class="tog"><input id="set-sound" type="checkbox" checked=${s.sound} onChange=${e => update(x => { x.sound = e.target.checked; })} />Âm thanh</label>
      <label class="tog"><input id="set-fps" type="checkbox" checked=${s.fps} onChange=${e => update(x => { x.fps = e.target.checked; })} />Hiện tốc độ khung hình</label>
      <button class="btn soft" onClick=${() => { setMenu(false); setWipe(true); }}><${Icon} n="trash" s=${17} />Học lại từ đầu</button></div>`}</div></header>
    ${wipe && html`<${Ask} text="Xóa toàn bộ tiến độ, điểm và lịch ôn tập? Việc này không hoàn tác được." yes="Xóa hết" onYes=${() => { update(x => { Object.assign(x, { j: { s: 0, b: 0, max: 0, done: {} }, seen: {}, srs: {}, xp: 0, days: [], iv: {}, teach: {} }); }); go('trang-chu'); location.reload(); }} onNo=${() => { setWipe(false); document.querySelector('.lvl').focus(); }} />`}
    ${cid ? html`<${Concept} id=${cid} key=${r} start=${start} back=${fromJ ? () => go('hanh-trinh') : null} />` : html`<${View} key=${tab} />`}`;
}
document.getElementById('app').textContent = '';
render(html`<${App} />`, document.getElementById('app'));
