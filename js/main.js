import { html, render, useState, useEffect, useStore, Icon, cx, go, Ask } from './ui/bits.js';
import { byId } from 'course/concepts/index.js';
import { S, level, streak, update } from './store.js';
import { Concept } from './ui/concept.js';
import { Lang, Other, Settings } from './ui/top.js';
import { course } from 'course/course.js';

const lazy = (imp, name) => { let C; return p => { const [, f] = useState(0), [e, setE] = useState(false); useEffect(() => { if (!C) imp().then(m => { C = m[name]; f(1); }, x => { console.error(x); setE(true); }); }, []); return C ? html`<${C} ...${p} />` : html`<div class="page"><p class="boot">${e ? 'Không tải được phần này. Kiểm tra mạng rồi mở lại.' : 'Đang tải…'}</p></div>`; }; };
const Home = lazy(() => import('./ui/home.js'), 'Home');
const Journey = lazy(() => import('./journey/journey.js'), 'Journey');
const Codex = lazy(() => import('./ui/codex.js'), 'Codex');
const Review = lazy(() => import('./review/review.js'), 'Review');
const Lab = lazy(() => import('course/lab/lab.js'), 'Lab');
const Interview = lazy(() => import('./interview/interview.js'), 'Interview');
const Video = lazy(() => import('./ui/video.js'), 'Video');

const NAV = [['map', 'Bản đồ', 'map'], ['journey', 'Hành trình', 'play'], ['handbook', 'Sổ tay', 'book'], ['review', 'Ôn tập', 'cards'], ['lab', 'Lab', 'lab'], ['interview', 'Phỏng vấn', 'board']];
const route = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch { /* hash hỏng */ } return h || 'map'; };

function App() {
  const s = useStore(), [r, setR] = useState(route()), [fromJ, setFromJ] = useState(() => !!history.state?.j && route().startsWith('c-')), [menu, setMenu] = useState(false), [wipe, setWipe] = useState(false);
  useEffect(() => { let was = route(), j = !!history.state?.j; const f = () => { const n = route(); j = n.startsWith('c-') && (was === 'journey' || j); if (j) history.replaceState({ j }, ''); setFromJ(j); was = n; setR(n); setMenu(false); scrollTo(0, 0); requestAnimationFrame(() => { const m = document.querySelector('main'); if (m) { m.tabIndex = -1; m.focus({ preventScroll: true }); } }); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const lv = level(s.xp), days = streak(s.days), due = Object.values(s.srs).filter(c => c.due <= Date.now()).length;
  const [kn, start] = r.slice(2).split('/'), cid = r.startsWith('c-') && Object.hasOwn(byId, kn) ? kn : null, film = /^video(\/|$)/.test(r), tab = cid ? 'handbook' : NAV.some(n => n[0] === r) ? r : 'map';
  useEffect(() => { document.title = (cid ? byId[cid].vi : film ? 'Video' : NAV.find(n => n[0] === tab)[1]) + ` · ${course.name} · Xưởng hệ thống`; }, [cid, tab, film]);
  useEffect(() => { if (!menu) return; const f = e => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.me')) setMenu(false); }; addEventListener('keydown', f); addEventListener('pointerdown', f); return () => { removeEventListener('keydown', f); removeEventListener('pointerdown', f); }; }, [menu]);
  const View = { map: Home, journey: Journey, handbook: Codex, review: Review, lab: Lab, interview: Interview }[tab];
  return html`<header class="top"><a class="brand" href="../" aria-label="Xưởng hệ thống, chọn khóa khác"><${Icon} n="back" s=${20} /><span><small>Xưởng hệ thống</small>${course.name}</span></a>
    <nav class="nav" aria-label="Các mục">${NAV.map(([id, t, ic]) => html`<a key=${id} href=${'#' + id} aria-current=${tab === id ? 'page' : null}><${Icon} n=${ic} s=${19} /><span>${t}</span>${id === 'review' && due > 0 && html`<i class="dot" aria-label=${due + ' thẻ tới hạn'}>${due > 99 ? '99+' : due}</i>`}</a>`)}</nav>
    <${Lang} /><div class="me"><button class="lvl" onClick=${() => setMenu(!menu)} aria-expanded=${menu} aria-label=${`Cấp ${lv.name}, ${s.xp} điểm${days > 0 ? `, chuỗi ${days} ngày` : ''}. Mở cài đặt`}>${days > 0 && html`<span class="fire"><${Icon} n="fire" s=${17} />${days}</span>`}<span class="ring" style=${`--p:${lv.pct}`}><b>${lv.i + 1}</b></span><span class="lname">${lv.name}</span></button>
    ${menu && html`<div class="menu"><p><b>${lv.name}</b>, ${s.xp} điểm. ${lv.next ? `Còn ${lv.next[0] - s.xp} điểm nữa lên ${lv.next[1]}.` : 'Bạn đã ở cấp cao nhất.'}</p>
      <${Settings} s=${s} />
      <button class="btn soft" onClick=${() => { setMenu(false); setWipe(true); }}><${Icon} n="trash" s=${17} />Học lại từ đầu</button></div>`}</div></header><${Other} />
    ${wipe && html`<${Ask} text="Xóa tiến độ, điểm và lịch ôn tập của khóa này? Việc này không hoàn tác được." yes="Xóa hết" onYes=${() => { update(x => { Object.assign(x, { j: { s: 0, b: 0, max: 0, done: {} }, seen: {}, srs: {}, xp: 0, days: [], iv: {}, teach: {} }); }); go('map'); location.reload(); }} onNo=${() => { setWipe(false); document.querySelector('.lvl').focus(); }} />`}
    ${cid ? html`<${Concept} id=${cid} key=${r} start=${start} back=${fromJ ? () => go('journey') : null} />` : film ? html`<${Video} start=${+r.slice(6) || 0} />` : html`<${View} key=${tab} />`}`;
}
document.getElementById('app').textContent = '';
render(html`<${App} />`, document.getElementById('app'));
