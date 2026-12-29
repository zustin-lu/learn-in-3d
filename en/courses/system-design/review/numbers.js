import { html } from 'app/ui/bits.js';
import { useNums } from 'app/review/numbers.js';

const LAT = [['Read from RAM', 1e-7, '~100 ns'], ['Read from SSD', 1e-4, '~0.1 ms'], ['Round trip in one data center', 5e-4, '~0.5 ms'], ['Ask Redis', 1e-3, '~1 ms'], ['Indexed query', 5e-3, '~5 ms'], ['Spinning disk seek', 1e-2, '~10 ms'], ['Vietnam to Singapore, round trip', 4e-2, '~40 ms'], ['Vietnam to the US, round trip', .2, '~200 ms'], ['Users start to lose their flow', 1, '~1 s']];
const QPS = [['One app server', 1e3, '~1k/s'], ['One Postgres, simple query', 1e4, '~10k/s'], ['One Redis', 1e5, '~100k/s'], ['One Kafka broker', 5e5, '~a few hundred thousand/s']];
const MATH = [['How many seconds in a day?', '~100k (86,400)'], ['1 million requests a day', '~12 per second'], ['Peak hour vs. average', '~2 to 5 times'], ['99.9% uptime', '~9 hours down a year'], ['99.99% uptime', '~53 minutes down a year'], ['2¹⁰', '~1 thousand (KB)'], ['2²⁰', '~1 million (MB)'], ['2³⁰', '~1 billion (GB)'], ['2⁴⁰', '~1 trillion (TB)']];
export function Numbers() {
  const { chart, list, head } = useNums();
  return html`<section class="rv-nums">${head('Numbers to remember', 'Hide numbers to guess')}
    <p class="hint">Rough figures for whiteboard math. Each step along is 10x longer.</p>
    <div class="rv-cols"><div><h3>How long it takes</h3>${chart(LAT, 1e-8, 1)}</div><div><h3>How much it handles</h3>${chart(QPS, 10, 1e6)}<h3>Quick math</h3>${list(MATH)}</div></div></section>`;
}
