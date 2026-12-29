import { html } from 'app/ui/bits.js';
import { useNums } from 'app/review/numbers.js';

const LAT = [['Đọc RAM', 1e-7, '~100 ns'], ['Đọc SSD', 1e-4, '~0,1 ms'], ['Khứ hồi cùng trung tâm dữ liệu', 5e-4, '~0,5 ms'], ['Hỏi Redis', 1e-3, '~1 ms'], ['Query có index', 5e-3, '~5 ms'], ['Đĩa quay tìm chỗ', 1e-2, '~10 ms'], ['Việt Nam tới Singapore, khứ hồi', 4e-2, '~40 ms'], ['Việt Nam tới Mỹ, khứ hồi', .2, '~200 ms'], ['Người dùng bắt đầu mất mạch', 1, '~1 s']];
const QPS = [['Một server ứng dụng', 1e3, '~1 nghìn/s'], ['Một Postgres, query đơn giản', 1e4, '~10 nghìn/s'], ['Một Redis', 1e5, '~100 nghìn/s'], ['Một broker Kafka', 5e5, '~vài trăm nghìn/s']];
const MATH = [['Một ngày có bao nhiêu giây?', '~100 nghìn (86.400)'], ['1 triệu request mỗi ngày', '~12 mỗi giây'], ['Giờ cao điểm so với trung bình', '~2 tới 5 lần'], ['99,9% sống', 'chết ~9 giờ mỗi năm'], ['99,99% sống', 'chết ~53 phút mỗi năm'], ['2¹⁰', '~1 nghìn (KB)'], ['2²⁰', '~1 triệu (MB)'], ['2³⁰', '~1 tỷ (GB)'], ['2⁴⁰', '~1 nghìn tỷ (TB)']];
export function Numbers() {
  const { chart, list, head } = useNums();
  return html`<section class="rv-nums">${head('Con số cần nhớ', 'Che số để đoán')}
    <p class="hint">Ước lượng để tính nhẩm trên bảng trắng. Cứ dài thêm một ô là gấp 10 lần.</p>
    <div class="rv-cols"><div><h3>Mất bao lâu</h3>${chart(LAT, 1e-8, 1)}</div><div><h3>Chịu được bao nhiêu</h3>${chart(QPS, 10, 1e6)}<h3>Tính nhẩm</h3>${list(MATH)}</div></div></section>`;
}
