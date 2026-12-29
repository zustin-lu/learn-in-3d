import { html } from 'app/ui/bits.js';
import { useNums } from 'app/review/numbers.js';

// Thang log, mỗi vạch gấp 10 lần vạch trước. Đơn vị: phút.
const TIME = [['Một unit test', 1 / 1200, '~vài chục ms'], ['Gạt blue-green', .1, '~vài giây'], ['Lấy lại cache', .5, '~nửa phút'], ['CI nên xong trong', 10, '~10 phút'], ['Mỗi nấc canary', 15, '~5 tới 15 phút'], ['Đội nhanh: hỏng rồi cứu lại', 60, 'dưới 1 giờ'], ['Đội nhanh: code tới khách', 1440, 'dưới 1 ngày'], ['Nhánh nên gộp sau', 1440, '~1 ngày'], ['Đội chậm: code tới khách', 130000, '1 tới 6 tháng']];
const DORA = [['Đưa code tới khách', 'dưới 1 ngày', '1 tới 6 tháng'], ['Ra bản', 'nhiều lần mỗi ngày', '1 tới 6 tháng một lần'], ['Bản bị hỏng', '~5%', '~40%'], ['Khôi phục', 'dưới 1 giờ', '1 tuần tới 1 tháng']];
const MATH = [['Tỉ lệ tháp test Google gợi ý', '70 : 20 : 10'], ['Canary 5%, bản mới lỗi 20%', 'cả hệ thống lỗi 1%'], ['20 test, mỗi cái đỏ bậy 1%', '~18% lượt đỏ oan'], ['100 test, mỗi cái đỏ bậy 1%', '~63% lượt đỏ oan'], ['Phút máy mỗi ngày', 'người × lượt đẩy × phút mỗi lượt'], ['Số máy lúc cao điểm', 'phút việc mỗi giờ ÷ 60'], ['Artifact trên GitHub Actions', 'mặc định giữ 90 ngày'], ['Cache trên GitHub Actions', '10 GB, 7 ngày không dùng là xóa'], ['Một job trên GitHub Actions', 'tối đa 6 giờ']];
export function Numbers() {
  const { shut, val, chart, list, head } = useNums();
  return html`<section class="rv-nums">${head('Con số cần nhớ', 'Che số để đoán')}
    <p class="hint">Ước lượng để tính nhẩm trên bảng trắng. Cứ dài thêm một ô là gấp 10 lần.</p>
    <div class="rv-cols"><div><h3>Mất bao lâu</h3>${chart(TIME, 1e-4, 130000)}</div><div><h3>Đội nhanh nhất và đội chậm nhất</h3><dl class="rv-math">${DORA.map(([a, x, y]) => html`<div key=${a}><dt>${a}</dt><dd>${val(a, x)} <small>so với ${shut(a) ? '…' : y}</small></dd></div>`)}</dl><p class="hint">Theo báo cáo DORA 2024.</p><h3>Tính nhẩm</h3>${list(MATH)}</div></div></section>`;
}
