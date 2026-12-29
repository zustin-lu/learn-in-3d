import { html } from 'app/ui/bits.js';
import { useNums } from 'app/review/numbers.js';

// Thang log, mỗi vạch gấp 10 lần vạch trước. Đơn vị: phút.
const TIME = [['One unit test', 1 / 1200, '~tens of ms'], ['Blue-green switch', .1, '~seconds'], ['Restore cache', .5, '~half a minute'], ['CI should finish in', 10, '~10 minutes'], ['Each canary step', 15, '~5 to 15 minutes'], ['Fast team: recovery', 60, 'under 1 hour'], ['Fast team: code to users', 1440, 'under 1 day'], ['Merge a branch within', 1440, '~1 day'], ['Slow team: code to users', 130000, '1 to 6 months']];
const DORA = [['Code to customers', 'under 1 day', '1 to 6 months'], ['Releases', 'many times a day', 'once per 1 to 6 months'], ['Bad releases', '~5%', '~40%'], ['Recovery', 'under 1 hour', '1 week to 1 month']];
const MATH = [['Google\'s suggested test pyramid ratio', '70 : 20 : 10'], ['5% canary, new version fails 20%', '1% errors system-wide'], ['20 tests, each falsely red 1%', '~18% of runs wrongly red'], ['100 tests, each falsely red 1%', '~63% of runs wrongly red'], ['Machine-minutes a day', 'people × pushes × minutes per run'], ['Machines at peak', 'work minutes per hour ÷ 60'], ['GitHub Actions artifacts', 'kept 90 days by default'], ['GitHub Actions cache', '10 GB, deleted after 7 days unused'], ['One GitHub Actions job', '6 hours at most']];
export function Numbers() {
  const { shut, val, chart, list, head } = useNums();
  return html`<section class="rv-nums">${head('Numbers to remember', 'Hide and guess')}
    <p class="hint">Rough figures for doing math on a whiteboard. Each step along is 10 times more.</p>
    <div class="rv-cols"><div><h3>How long it takes</h3>${chart(TIME, 1e-4, 130000)}</div><div><h3>Fastest and slowest teams</h3><dl class="rv-math">${DORA.map(([a, x, y]) => html`<div key=${a}><dt>${a}</dt><dd>${val(a, x)} <small>vs ${shut(a) ? '…' : y}</small></dd></div>`)}</dl><p class="hint">From the 2024 DORA report.</p><h3>Quick math</h3>${list(MATH)}</div></div></section>`;
}
