// 12 đề phỏng vấn + hàm chấm. File thuần (không DOM) để kiểm tra được bằng node.
export const KINDS = {
  client: { n: 'Người dùng', c: '#e6c27a', ref: 'client-server', d: 'M12 4a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM5 20c.5-4 3.500-6 7-6s6.500 2 7 6' },
  dns: { n: 'DNS', c: '#e3d3a0', ref: 'dns', d: 'M4 6h10l3 3-3 3H4zM20 13H10l-3 3 3 3h10zM12 3v18' },
  cdn: { n: 'CDN', c: '#a9c3cf', ref: 'cdn', d: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' },
  lb: { n: 'Load balancer', c: '#a9c3cf', ref: 'load-balancer', d: 'M4 12h6M10 12l8-6M10 12h9M10 12l8 6M15 5.500l3.500.2-.7 3.400M17.800 15l.7 3.400-3.500.2' },
  gw: { n: 'API gateway', c: '#a9c3cf', ref: 'api-gateway', d: 'M4 20V9l8-5 8 5v11M9 20v-7h6v7M4 20h16' },
  svc: { n: 'Service', c: '#9fc4aa', ref: 'client-server', d: 'M4 4h16v7H4zM4 13h16v7H4zM7.500 7.500h.01M7.500 16.500h.01M12 7.500h5M12 16.500h5' },
  ws: { n: 'WebSocket', c: '#9fc4aa', ref: 'realtime', d: 'M4 9h14l-4-4M20 15H6l4 4' },
  worker: { n: 'Worker', c: '#9fc4aa', ref: 'message-queue', d: 'M12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100' },
  cache: { n: 'Cache', c: '#dfa596', ref: 'caching', d: 'M13 3L5 14h6l-1 7 8-11h-6z' },
  sql: { n: 'SQL', c: '#c2b8d4', ref: 'database', d: 'M5 6c0-1.700 3.100-3 7-3s7 1.300 7 3-3.100 3-7 3-7-1.300-7-3zM5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3' },
  nosql: { n: 'NoSQL', c: '#c2b8d4', ref: 'sql-nosql', d: 'M9 4c-3 0-3 2-3 4s0 4-3 4c3 0 3 2 3 4s0 4 3 4M15 4c3 0 3 2 3 4s0 4 3 4c-3 0-3 2-3 4s0 4-3 4' },
  blob: { n: 'Object storage', c: '#c2b8d4', ref: 'object-storage', d: 'M4 7l2 13h12l2-13M4 7c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3z' },
  search: { n: 'Search', c: '#c2b8d4', ref: 'search', d: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21' },
  queue: { n: 'Queue', c: '#e0b48c', ref: 'message-queue', d: 'M3 8h18v8H3zM8 8v8M13 8v8M18 8v8' },
  mon: { n: 'Monitor', c: '#d3d8cc', ref: 'observability', d: 'M3 13h4l3-8 4 14 3-6h4' },
  ext: { n: 'Bên thứ ba', c: '#d3d8cc', ref: 'circuit-breaker', d: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6' },
  note: { n: 'Ghi chú', c: '#e3d3a0', d: 'M5 4h14v11l-5 5H5zM14 20v-5h5' },
};

const need = (k, label, hint, ans, ref, w = 2) => ({ k: k.split('|'), label, hint, ans, ref, w });
const link = (a, b, label, hint, ans, ref, w = 2) => ({ a: a.split('|'), b: b.split('|'), label, hint, ans, ref, w });
const FLOW = [['client'], ['lb', 'gw'], ['svc', 'ws'], ['sql', 'nosql']];
const flow = (chain, ans) => ({ flow: chain, label: 'Yêu cầu chảy đúng thứ tự', hint: 'Lần theo mũi tên từ đầu tới cuối: có chỗ nào đứt hoặc ngược chiều không?', ans, ref: 'client-server', w: 3 });
const front = [
  need('client', 'Có người dùng', 'Yêu cầu đầu tiên đến từ đâu?', 'Đặt khối Người dùng ở mép trái làm điểm bắt đầu.', 'client-server', 1),
  need('lb|gw', 'Có cửa trước', 'Có 10 máy chạy service, ai quyết định yêu cầu này vào máy nào?', 'Load balancer hoặc API gateway đứng trước các service.', 'load-balancer'),
  flow(FLOW, 'Người dùng → Load balancer/Gateway → Service → Database, mũi tên đi theo đường của yêu cầu.'),
];

const hasDb = need('sql|nosql', 'Có database', 'Tắt hết máy rồi bật lại, dữ liệu còn ở đâu?', 'SQL hoặc NoSQL giữ bản gốc. Cache chỉ là bản chép.', 'database', 3);

export const PROBLEMS = [
  {
    id: 'rut-gon-link', ic: 'M10 14a4 4 0 005.700 0l3-3A4 4 0 0013 5.300l-1 1M14 10a4 4 0 00-5.700 0l-3 3A4 4 0 0011 18.700l1-1', name: 'Rút gọn link', level: 1, tests: 'Đọc cực nhiều, mã không trùng, cache', brief: 'Thiết kế dịch vụ biến một URL dài thành link ngắn, bấm vào thì chuyển về trang gốc.',
    ask: [
      ['Tạo bao nhiêu link và mở bao nhiêu lượt mỗi ngày?', 1, 'Khoảng 10 triệu người dùng mỗi ngày. Mở link nhiều gấp 100 lần tạo link.'],
      ['Link có hết hạn không?', 1, 'Mặc định giữ 5 năm, người tạo được đặt hạn riêng.'],
      ['Mã ngắn có cần khó đoán không?', 1, 'Có. Nhiều link trỏ tới tài liệu riêng.'],
      ['Có cần đếm lượt bấm không?', 1, 'Có, nhưng số liệu trễ vài phút cũng được.'],
      ['Tôi nên viết bằng Go hay Java?', 0, 'Tùy bạn. Câu này không làm thiết kế khác đi.'],
      ['Trang quản trị có chế độ tối không?', 0, 'Hôm nay ta không bàn giao diện.'],
      ['Có cần chạy trên Kubernetes không?', 0, 'Cách triển khai để sau. Hãy hỏi về người dùng và dữ liệu.'],
    ],
    scope: { yes: ['Tạo link ngắn', 'Mở link là chuyển trang', 'Đếm lượt bấm'], no: ['Giao diện quản trị', 'Quảng cáo'], quality: ['Chuyển trang dưới 100 ms', 'Mở link gần như không được chết'] },
    est: { dau: 1e7, per: 10, perL: 'Lượt mở link mỗi người', perMax: 50, ratio: 100, kb: .5, kbL: 'Cỡ một link', quiz: { q: 'Đọc gấp 100 lần ghi, dung lượng mỗi năm khá nhỏ. Nên đầu tư vào đâu trước?', a: ['Cache cho những link hay được mở', 'Shard database ngay từ ngày đầu', 'Queue cho từng lượt mở link'], ok: 0, why: 'Đọc áp đảo và một số ít link chiếm phần lớn lượt mở, nên cache ăn ngay. Dữ liệu ~1 TB sau 5 năm chưa cần shard.' } },
    api: ['POST /links {url, expires} → {code}', 'GET /{code} → 302 về URL gốc', 'GET /links/{code}/stats'], data: ['links(code khóa chính, url, user_id, expires_at)', 'click_stats(code, giờ, quốc gia, số lượt), worker cộng dồn'],
    dataQuiz: { q: 'Sinh mã 7 ký tự thế nào để hai máy không ra trùng?', a: ['Cấp mỗi máy một dải ID, đổi ID sang base62', 'Băm URL rồi cắt lấy 7 ký tự đầu là xong', 'Đếm số dòng hiện có trong bảng rồi cộng 1'], ok: 0, why: 'Băm rồi cắt vẫn có thể trùng. Đếm dòng thì hai máy cùng ra một số. 62^7 được ~3,5 nghìn tỷ mã, muốn khó đoán thì xáo ID trước khi đổi.' },
    rubric: [...front, hasDb, need('cache', 'Có cache', 'Một link hot bị mở 2.000 lần mỗi giây. Hỏi database 2.000 lần à?', 'Đặt Redis giữa service và database, giữ code → url.', 'caching', 3), link('svc', 'cache', 'Service đọc cache trước', 'Ai hỏi cache?', 'Nối service với cache: có trong cache thì trả luôn, không có mới hỏi database.', 'caching'), need('queue', 'Đếm lượt bấm không chặn chuyển trang', 'Khách có phải chờ ghi xong số liệu mới được chuyển trang không?', 'Đẩy sự kiện bấm vào queue, trả 302 ngay.', 'message-queue'), link('queue', 'worker|svc', 'Có người lấy việc ra khỏi queue', 'Sự kiện nằm trong queue rồi ai cộng dồn?', 'Worker lấy từng lô, cộng dồn rồi ghi vào bảng thống kê.', 'message-queue')],
    waste: { ws: 'Không ai cần đẩy tin tức thì ở đây.', search: 'Tra bằng khóa chính, không cần máy tìm kiếm.', blob: 'Chỉ lưu chuỗi ngắn, không có file.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 1], ['c', 'svc', 2, 1, 'API link'], ['d', 'cache', 3, 0, 'Redis'], ['e', 'sql', 3, 1, 'links'], ['f', 'queue', 2, 2, 'Lượt bấm'], ['g', 'worker', 3, 2, 'Cộng dồn'], ['h', 'nosql', 4, 2, 'Thống kê']], e: ['ab', 'bc', 'cd', 'ce', 'cf', 'fg', 'gh'] },
    walk: ['Tạo: API lấy ID từ dải được cấp, xáo ID, đổi sang base62, ghi vào links.', 'Mở: hỏi Redis trước, không có mới đọc database, trả 302.', 'Thống kê: bắn sự kiện vào queue, worker cộng dồn sau.'],
    deep: [['Trả 301 hay 302?', '301 thì trình duyệt nhớ luôn, nhẹ tải nhưng mất số liệu bấm. Cần đếm lượt thì dùng 302.'], ['Một link bỗng được cả nước mở thì sao?', 'Key nóng: giữ thêm bản trong bộ nhớ từng máy API vài giây, hoặc chép key ra nhiều node Redis.'], ['Bot dò mã để xem link riêng tư?', 'Sau 5 năm, dò chừng 2.000 mã 7 ký tự là trúng một link. Link riêng tư dùng mã ngẫu nhiên dài hơn, giới hạn lượt gọi, và bắt đăng nhập.']],
  },
  {
    id: 'bang-tin', ic: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5', name: 'Bảng tin mạng xã hội', level: 2, tests: 'Fan-out khi ghi hay khi đọc', brief: 'Thiết kế bảng tin: người dùng đăng bài, mở app là thấy bài mới của những người mình theo dõi.',
    ask: [
      ['Một người theo dõi tối đa bao nhiêu người? Người nổi tiếng có bao nhiêu follower?', 1, 'Theo dõi tối đa 5.000. Người nổi tiếng có tới 50 triệu follower.'],
      ['Bài mới cần hiện sau bao lâu?', 1, 'Chậm vài giây cũng được.'],
      ['Sắp theo thời gian hay theo mức hợp gu?', 1, 'Bản đầu cứ theo thời gian.'],
      ['Bài có ảnh, video không?', 1, 'Có ảnh. Video để sau.'],
      ['Tên cột trong database nên đặt kiểu gì?', 0, 'Chi tiết đó chưa ảnh hưởng gì lúc này.'],
      ['Có làm giống hệt Facebook không?', 0, 'Câu hỏi rộng quá, không giúp chốt phạm vi.'],
      ['Nút thích đặt bên trái hay phải?', 0, 'Giao diện nằm ngoài buổi này.'],
    ],
    scope: { yes: ['Đăng bài có ảnh', 'Theo dõi người khác', 'Xem bảng tin theo thời gian'], no: ['Xếp hạng bằng AI', 'Tin nhắn'], quality: ['Mở bảng tin dưới 200 ms', 'Chấp nhận trễ vài giây'] },
    est: { dau: 1e8, per: 20, perL: 'Lượt mở bảng tin mỗi người', perMax: 100, ratio: 40, kb: 2, kbL: 'Cỡ một bài (chưa kể ảnh)', quiz: { q: 'Mỗi lần mở bảng tin phải gom bài của 500 người đang theo dõi, đỉnh vài chục nghìn lượt/giây. Làm sao?', a: ['Ghép sẵn bảng tin và để trong cache', 'JOIN lại từ đầu mỗi lần mở app', 'Tăng timeout để query kịp chạy xong'], ok: 0, why: 'Ghép lúc đọc là 23 nghìn × 500 lượt tra mỗi giây. Đẩy sẵn id bài lúc ghi chỉ ~290 nghìn lượt ghi/giây, nhẹ hơn 40 lần, nhưng vẫn cần nhiều node Redis.' } },
    api: ['POST /posts {text, media_ids} → {post_id}', 'GET /feed?cursor=… → {items, next_cursor}', 'POST /follows {user_id}'], data: ['posts(post_id, author_id, text, created_at), tra theo (author_id, created_at)', 'follows(follower_id, followee_id)', 'feed:{user_id} trong Redis: danh sách post_id mới nhất'],
    dataQuiz: { q: 'Phân trang bảng tin bằng gì khi bài mới liên tục chèn lên đầu?', a: ['Cursor theo bài cuối đã xem', 'OFFSET 20, OFFSET 40, OFFSET 60', 'Tải hết rồi cắt ở phía app'], ok: 0, why: 'OFFSET bị lệch khi có bài mới (thấy bài trùng) và càng sâu càng chậm. Cursor nhảy thẳng tới chỗ đang xem.' },
    rubric: [...front, hasDb, need('queue', 'Phát tán bài bất đồng bộ', 'Đăng một bài mà phải chép cho 1.000 follower rồi mới báo xong à?', 'Ghi bài xong thì đẩy sự kiện vào queue, trả lời ngay.', 'message-queue', 3), link('queue', 'worker|svc', 'Worker fan-out', 'Ai chép id bài vào bảng tin của từng follower?', 'Worker lấy sự kiện, đọc danh sách follower, đẩy post_id vào từng bảng tin.', 'pub-sub'), need('cache', 'Bảng tin dựng sẵn trong cache', 'Mở app 20 lần một ngày, lần nào cũng ghép lại từ đầu?', 'Giữ vài trăm post_id mới nhất của mỗi người trong Redis.', 'caching', 3), link('worker|svc', 'cache', 'Có đường ghi và đọc cache', 'Bảng tin dựng sẵn được ai ghi, ai đọc?', 'Worker ghi, service bảng tin đọc.', 'caching'), need('blob', 'Ảnh ở object storage', 'Ảnh 3 MB cất ở đâu?', 'Object storage, database chỉ giữ đường dẫn.', 'object-storage'), need('cdn', 'CDN cho ảnh', 'Khách ở xa tải ảnh từ đâu cho nhanh?', 'CDN đặt trước object storage.', 'cdn', 1)],
    waste: { ext: 'Bản đầu chưa cần gọi bên ngoài.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 2], ['c', 'svc', 1, 1, 'Đăng bài'], ['d', 'svc', 2, 2, 'Bảng tin'], ['e', 'nosql', 2, 1, 'posts, follows'], ['f', 'queue', 2, 0, 'Bài mới'], ['g', 'worker', 3, 1, 'Fan-out'], ['h', 'cache', 3, 2, 'Bảng tin sẵn'], ['i', 'cdn', 0, 0], ['j', 'blob', 1, 0, 'Ảnh']], e: ['ab', 'ai', 'ij', 'bc', 'bd', 'cj', 'ce', 'cf', 'fg', 'ge', 'gh', 'dh', 'de'] },
    walk: ['Đăng: ghi bài, ảnh lên kho, bắn sự kiện, trả lời ngay.', 'Fan-out: worker đọc follows, đẩy post_id vào bảng tin của từng follower.', 'Đọc: lấy danh sách id trong Redis, rồi lấy nội dung bài.'],
    deep: [['Người nổi tiếng 50 triệu follower đăng bài?', 'Không fan-out cho họ. Lúc đọc mới trộn bài của họ vào bảng tin dựng sẵn. Đó là cách lai.'], ['Người dùng bỏ app 6 tháng thì sao?', 'Không dựng sẵn cho người không hoạt động. Họ quay lại thì dựng lại từ database.'], ['Mất sạch Redis thì sao?', 'Bảng tin là dữ liệu dẫn xuất, dựng lại được từ posts và follows. Dựng dần khi có người mở, tránh ùa vào database.']],
  },
  {
    id: 'chat', ic: 'M4 5h16v11H10l-5 4v-4H4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01', name: 'Nhắn tin', level: 2, tests: 'Kết nối giữ lâu, thứ tự tin, trạng thái online', brief: 'Thiết kế ứng dụng chat 1:1 và nhóm nhỏ, tin tới ngay, có trạng thái đã gửi và đã xem.',
    ask: [
      ['Nhóm tối đa bao nhiêu người?', 1, 'Tối đa 200 người.'],
      ['Người nhận đang offline thì sao?', 1, 'Lưu lại, gửi thông báo đẩy, mở app là nhận đủ.'],
      ['Giữ lịch sử bao lâu?', 1, 'Giữ mãi, xem được trên nhiều thiết bị.'],
      ['Có gửi file, ảnh không?', 1, 'Có ảnh, tối đa 20 MB.'],
      ['Bong bóng chat bo góc bao nhiêu?', 0, 'Phần đó để đội thiết kế lo.'],
      ['Dùng thư viện socket nào?', 0, 'Chọn sau. Trước mắt cần biết quy mô và tính năng.'],
      ['Có nên dùng blockchain không?', 0, 'Không có yêu cầu nào cần tới nó.'],
    ],
    scope: { yes: ['Chat 1:1 và nhóm ≤ 200', 'Đã gửi, đã xem', 'Đồng bộ nhiều thiết bị'], no: ['Gọi thoại, gọi video', 'Tìm trong tin nhắn'], quality: ['Tin tới dưới 500 ms', 'Không mất tin, đúng thứ tự trong một cuộc chat'] },
    est: { dau: 5e7, per: 40, perL: 'Tin gửi mỗi người', perMax: 200, ratio: 1, kb: .3, kbL: 'Cỡ một tin', quiz: { q: 'Đỉnh có 10 triệu kết nối mở cùng lúc, mỗi máy giữ được ~100 nghìn. Điều đó dẫn tới gì?', a: ['Cần ~100 máy WebSocket và bảng ghi ai nối ở máy nào', 'Một máy thật mạnh là đủ cho mọi kết nối', 'Cho app hỏi server mỗi giây một lần cho đơn giản'], ok: 0, why: 'Hai người chat thường nằm ở hai máy khác nhau, nên phải biết người nhận đang nối ở máy nào để chuyển tin sang.' } },
    api: ['WS send {chat_id, client_msg_id, text}', 'WS nhận {chat_id, seq, from, text}', 'WS read {chat_id, seq}', 'GET /chats/{id}/messages?before=seq'], data: ['messages(chat_id, tháng, seq, sender_id, text, ts), chia theo (chat_id, tháng), xếp theo seq', 'members(chat_id, user_id, seq đã xem)', 'conn:{user_id} → các cặp (thiết bị, máy WebSocket), có TTL'],
    dataQuiz: { q: 'Lưu tin nhắn ở đâu, khóa thế nào?', a: ['NoSQL kiểu cột rộng, chia theo chat_id, xếp theo seq', 'SQL một bảng duy nhất, khóa là thời gian gửi', 'Redis là đủ, vì tin nhắn cần đọc thật nhanh'], ok: 0, why: 'Ghi rất nhiều và luôn đọc theo một cuộc chat: chia theo chat_id, xếp theo seq là lấy một khúc liền nhau. Giữ mãi thì chia thêm theo tháng cho khỏi phình. Thời gian có thể trùng và lệch đồng hồ.' },
    rubric: [...front, need('ws', 'Máy chủ giữ kết nối', 'Server muốn báo tin mới cho máy người nhận thì bằng cách nào?', 'WebSocket: giữ đường dây mở, server tự đẩy tin xuống.', 'realtime', 3), link('client', 'ws', 'Khách nối tới máy WebSocket', 'Điện thoại của khách chạm vào máy WebSocket bằng đường nào?', 'Người dùng → Load balancer → WebSocket, giữ đường dây mở.', 'realtime'), need('cache', 'Biết ai đang nối ở máy nào', 'An nối máy 3, Bình nối máy 8. Máy 3 tìm Bình ở đâu?', 'Lưu user → máy WebSocket trong Redis, có TTL và nhịp tim.', 'stateless'), need('queue', 'Chuyển tin giữa các máy', 'Tin từ máy 3 sang máy 8 đi bằng đường nào, và nếu máy 8 vừa chết?', 'Queue, pub/sub hoặc gọi thẳng sang máy kia. Rớt cũng không mất, vì tin đã lưu và app xin lại từ seq cuối.', 'pub-sub', 1), need('nosql|sql', 'Kho tin nhắn ghi nhiều', 'Hàng tỷ tin mỗi ngày, luôn đọc theo từng cuộc chat. Kho nào hợp?', 'NoSQL cột rộng, hoặc SQL chia shard, đều chia theo chat_id.', 'sql-nosql'), need('ext', 'Báo cho người offline', 'Bình đã tắt app. Làm sao Bình biết có tin?', 'Gửi qua dịch vụ thông báo đẩy của Apple và Google.', 'message-queue', 1)],
    waste: {},
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 1], ['c', 'ws', 2, 1, 'Máy WebSocket'], ['d', 'svc', 3, 0, 'Chat'], ['e', 'cache', 2, 0, 'Ai ở máy nào'], ['f', 'nosql', 4, 1, 'Tin nhắn'], ['g', 'queue', 3, 1, 'Chuyển tin'], ['h', 'worker', 3, 2, 'Báo offline'], ['i', 'ext', 4, 2, 'APNs, FCM'], ['k', 'blob', 0, 0, 'Ảnh']], e: ['ab', 'ak', 'bc', 'ce', 'cd', 'df', 'dg', 'gc', 'gh', 'hi'] },
    walk: ['Gửi: tin vào máy WebSocket, Chat gán seq, lưu xong mới báo đã gửi.', 'Nhận: tra Redis xem người nhận ở máy nào, đẩy qua đó.', 'Offline: worker gửi thông báo đẩy, mở app thì kéo tin từ seq cuối.'],
    deep: [['Làm sao tin không lặp khi mạng chập chờn?', 'App gắn client_msg_id cho mỗi tin. Server thấy id cũ thì trả lại kết quả cũ, không lưu lần nữa.'], ['Đảm bảo thứ tự thế nào?', 'Chỉ cần đúng trong một cuộc chat: cấp seq tăng dần theo chat_id, app xếp theo seq và phát hiện thiếu.'], ['Một máy WebSocket chết thì sao?', '100 nghìn máy khách nối lại, lệch nhịp ngẫu nhiên để khỏi ùa vào, rồi xin tin từ seq cuối đã nhận.'], ['Trạng thái online cập nhật kiểu gì cho nhẹ?', 'Nhịp tim 30 giây kèm TTL. Chỉ báo cho người đang mở cuộc chat đó.']],
  },
  {
    id: 'xem-video', ic: 'M3 5h18v14H3zM10 9l5 3-5 3z', name: 'Xem video', level: 2, tests: 'File lớn, xử lý nền, CDN', brief: 'Thiết kế nền tảng tải lên và xem video, chạy mượt trên mạng yếu lẫn mạnh.',
    ask: [
      ['Video dài và nặng tối đa bao nhiêu?', 1, 'Tối đa 1 giờ, 5 GB.'],
      ['Tải lên xong bao lâu thì phải xem được?', 1, 'Trong vài phút là ổn.'],
      ['Người xem ở đâu, dùng thiết bị gì?', 1, 'Khắp thế giới, phần lớn trên điện thoại.'],
      ['Tỉ lệ xem so với tải lên?', 1, 'Xem nhiều gấp vài trăm lần tải lên.'],
      ['Có cần viết trình phát video từ đầu không?', 0, 'Không. Trình duyệt và app đã có sẵn.'],
      ['Logo ở góc nào của video?', 0, 'Không ảnh hưởng tới thiết kế hệ thống.'],
      ['Tôi dùng ffmpeg bản mấy?', 0, 'Chi tiết cài đặt, để sau.'],
    ],
    scope: { yes: ['Tải video lên', 'Xem ở nhiều chất lượng', 'Đếm lượt xem'], no: ['Phát trực tiếp', 'Gợi ý video'], quality: ['Bắt đầu phát dưới 2 giây', 'Tự đổi chất lượng theo mạng'] },
    est: { dau: 5e7, per: 5, perL: 'Video xem mỗi người', perMax: 50, ratio: 300, kb: 1e5, kbL: 'Cỡ một video sau nén', quiz: { q: 'Mỗi giây có hàng nghìn lượt xem, mỗi lượt vài chục MB. Nút cổ chai là gì?', a: ['Băng thông, nên đẩy video ra CDN', 'CPU của máy chủ API', 'Số kết nối tới database'], ok: 0, why: 'Cộng lại hàng nghìn Gbit/giây, không thể đi qua máy chủ của mình. CDN phục vụ phần lớn, gốc chỉ gánh phần còn lại.' } },
    api: ['POST /videos → {id, upload_url}', 'PUT upload_url (từng khúc, thẳng lên kho)', 'POST /videos/{id}/complete → xếp việc chuyển mã', 'GET /videos/{id} → {title, manifest_url}'], data: ['videos(id, owner_id, title, status, manifest_url)', 'File ở kho: /{id}/{chất lượng}/{khúc}.ts'],
    dataQuiz: { q: 'Người dùng tải file 5 GB lên bằng đường nào?', a: ['Thẳng lên object storage bằng URL ký sẵn, chia khúc', 'Qua máy chủ API rồi máy chủ chép sang kho', 'Lưu vào cột BLOB trong database cho gọn'], ok: 0, why: 'URL ký sẵn giúp máy chủ API không phải gánh băng thông. Chia khúc thì đứt mạng chỉ gửi lại khúc hỏng.' },
    rubric: [...front, hasDb, need('blob', 'Kho file cho video', 'File 5 GB cất ở đâu?', 'Object storage, database chỉ giữ thông tin và đường dẫn.', 'object-storage', 3), need('cdn', 'CDN phát video', 'Khách ở Brazil xem video đặt tại Singapore thì sao?', 'CDN giữ các khúc video gần người xem.', 'cdn', 3), link('cdn', 'blob', 'CDN lấy từ kho gốc', 'CDN chưa có video thì lấy từ đâu?', 'Nối CDN với object storage.', 'cdn'), link('client', 'cdn', 'Người xem lấy video từ CDN', 'Video đi thẳng từ CDN tới khách hay vòng qua máy chủ API?', 'Nối Người dùng với CDN.', 'cdn', 1), need('queue', 'Xếp hàng chuyển mã', 'Chuyển mã 10 phút, có bắt người tải lên ngồi chờ?', 'Tải xong thì đẩy việc vào queue.', 'message-queue'), link('queue', 'worker|svc', 'Worker chuyển mã', 'Ai tạo ra bản 360p, 720p, 1080p?', 'Nhóm worker lấy việc từ queue, chuyển mã song song từng khúc.', 'message-queue'), link('worker|svc', 'blob', 'Worker ghi kết quả vào kho', 'Bản đã chuyển mã nằm ở đâu?', 'Worker đọc bản gốc và ghi các bản mới vào object storage.', 'object-storage', 1)],
    waste: { ws: 'Xem video theo yêu cầu dùng HTTP thường là đủ.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'cdn', 0, 2], ['c', 'lb', 0, 0], ['d', 'svc', 1, 1, 'Video API'], ['e', 'blob', 1, 2, 'Kho video'], ['f', 'sql', 2, 0, 'Thông tin video'], ['g', 'queue', 2, 1, 'Chờ chuyển mã'], ['h', 'worker', 2, 2, 'Chuyển mã'], ['i', 'cache', 1, 0, 'Video hot']], e: ['ab', 'ac', 'ae', 'cd', 'be', 'df', 'di', 'de', 'dg', 'gh', 'he'] },
    walk: ['Tải lên: API cấp URL ký sẵn, app đẩy từng khúc thẳng lên kho.', 'Xử lý: queue giao việc, worker cắt khúc và tạo nhiều chất lượng.', 'Xem: app lấy manifest, tải từng khúc từ CDN, mạng yếu thì xuống 360p.'],
    deep: [['Vì sao cắt video thành khúc vài giây?', 'Xem được ngay, tua nhanh, đổi chất lượng giữa chừng, và chuyển mã song song được.'], ['Đếm lượt xem cho video triệu view mỗi giờ?', 'Không UPDATE từng dòng. Gom sự kiện qua queue, cộng dồn theo lô, chấp nhận trễ.'], ['CDN rất tốn tiền, giảm sao?', 'Dùng mã nén mới cho video đông người xem, bớt bản chất lượng cao của video ít xem, thương lượng giá. Quy mô rất lớn thì tự đặt máy cache.']],
  },
  {
    id: 'goi-xe', ic: 'M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v2.500M18 16v2.500M7.500 14h.01M16.500 14h.01', name: 'Gọi xe', level: 3, tests: 'Vị trí thời gian thực, tìm gần, ghép cặp', brief: 'Thiết kế ứng dụng gọi xe: tìm tài xế gần nhất, ghép chuyến, theo dõi xe chạy trên bản đồ.',
    ask: [
      ['Tài xế gửi vị trí bao lâu một lần?', 1, 'Khoảng 4 giây một lần khi đang bật app.'],
      ['Có bao nhiêu tài xế cùng lúc?', 1, 'Khoảng 1 triệu lúc cao điểm.'],
      ['Ghép theo tiêu chí gì?', 1, 'Gần nhất trước. Mỗi tài xế chỉ nhận một chuyến.'],
      ['Có thanh toán trong app không?', 1, 'Có, qua cổng thanh toán bên ngoài.'],
      ['Tự vẽ bản đồ luôn không?', 0, 'Dùng dịch vụ bản đồ có sẵn.'],
      ['Xe trên bản đồ màu gì?', 0, 'Không quan trọng cho buổi này.'],
      ['Có cần app cho đồng hồ thông minh không?', 0, 'Ngoài phạm vi.'],
    ],
    scope: { yes: ['Khách đặt xe', 'Tìm và ghép tài xế gần', 'Theo dõi vị trí xe'], no: ['Đi chung xe', 'Tính giá cao điểm'], quality: ['Ghép dưới 10 giây', 'Một tài xế không nhận hai chuyến'] },
    est: { dau: 1e6, per: 7200, dauL: 'Tài xế chạy mỗi ngày', perL: 'Lần gửi vị trí mỗi tài xế', perMax: 21600, live: 1, kb: .1, kbL: 'Cỡ một vị trí', quiz: { q: 'Đỉnh hàng trăm nghìn vị trí ghi mỗi giây, và chỉ vị trí mới nhất là quan trọng. Cất ở đâu?', a: ['Trong RAM (Redis Geo), ghi đè, loại người im lâu', 'INSERT từng vị trí vào SQL rồi đánh index', 'Object storage, mỗi vị trí là một file nhỏ'], ok: 0, why: 'Vị trí cũ vô giá trị sau vài giây. Ghi đè trong RAM, chia theo thành phố ra vài node Redis. Lịch sử chuyến thì gom lô lưu riêng.' } },
    api: ['WS driver.location {lat, lng}', 'POST /trips {from, to} → {trip_id}', 'POST /trips/{id}/accept'], data: ['trips(id, rider_id, driver_id, status, from, to), driver_id duy nhất trong các chuyến đang chạy', 'geo:{thành phố} → vị trí tài xế rảnh', 'seen:{driver_id}, TTL ~30 giây, hết hạn thì loại khỏi geo'],
    dataQuiz: { q: 'Tìm tài xế trong bán kính 2 km cho nhanh bằng cách nào?', a: ['Chia bản đồ thành ô (geohash), tìm ô mình và ô kề', 'Tính khoảng cách tới từng tài xế trong thành phố', 'Đánh index riêng cho cột lat và cột lng là đủ'], ok: 0, why: 'Geohash biến vị trí thành chuỗi, gần nhau thường chung phần đầu. Chọn ô rộng hơn 2 km, rồi xét thêm 8 ô kề vì tài xế có thể ở ngay bên kia ranh giới.' },
    rubric: [...front, need('ws', 'Kênh thời gian thực', 'Tài xế gửi vị trí 4 giây một lần, khách nhìn xe chạy. Kết nối kiểu gì?', 'WebSocket cho cả tài xế và khách.', 'realtime', 3), link('client', 'ws', 'Tài xế nối tới máy WebSocket', 'Điện thoại của tài xế chạm vào máy WebSocket bằng đường nào?', 'Người dùng → Load balancer → WebSocket, giữ đường dây mở.', 'realtime'), need('cache', 'Vị trí mới nhất trong RAM', 'Ghi hàng trăm nghìn vị trí mỗi giây vào đâu?', 'Redis Geo, ghi đè vị trí cũ. Tài xế im quá 30 giây thì loại ra.', 'caching', 3), link('svc|ws', 'cache', 'Ghép chuyến đọc kho vị trí', 'Service ghép chuyến lấy danh sách tài xế gần từ đâu?', 'Nối service với kho vị trí.', 'caching'), need('sql', 'Chuyến đi cần giao dịch', 'Hai khách cùng được ghép một tài xế. Kho nào chặn được?', 'SQL, với khóa duy nhất theo driver_id cho các chuyến đang chạy. Ghi chuyến thứ hai sẽ bị từ chối.', 'transactions'), need('ext', 'Bản đồ và thanh toán bên ngoài', 'Tính đường đi và trừ tiền thẻ ai làm?', 'Gọi dịch vụ bản đồ, cổng thanh toán. Nhớ timeout và retry.', 'timeout', 1), need('queue', 'Sự kiện chuyến đi', 'Kết thúc chuyến: trừ tiền, gửi hóa đơn, cộng điểm. Làm hết trong một request?', 'Bắn sự kiện vào queue, mỗi bên tự xử lý.', 'pub-sub', 1)],
    waste: { search: 'Tìm gần dùng chỉ mục không gian, không phải tìm theo từ.' },
    sample: { n: [['a', 'client', 0, 1, 'Khách, tài xế'], ['b', 'lb', 1, 1], ['c', 'ws', 2, 0, 'Vị trí'], ['d', 'cache', 3, 0, 'Redis Geo'], ['e', 'svc', 2, 1, 'Ghép chuyến'], ['f', 'sql', 3, 1, 'trips'], ['g', 'queue', 2, 2, 'Sự kiện chuyến'], ['h', 'worker', 3, 2, 'Thu tiền'], ['i', 'ext', 4, 2, 'Cổng thanh toán']], e: ['ab', 'bc', 'be', 'cd', 'ed', 'ef', 'ec', 'eg', 'gh', 'hi'] },
    walk: ['Vị trí: tài xế gửi qua WebSocket, ghi đè vào Redis Geo.', 'Ghép: lấy tài xế ở ô gần, mời từng người vài giây, khóa tới khi hết lượt mời.', 'Kết thúc: bắn sự kiện, worker gọi cổng thanh toán.'],
    deep: [['Hai khách cùng giành một tài xế?', 'Giữ chỗ tài xế bằng khóa có hạn trong Redis. Chốt trong SQL: khóa duy nhất theo driver_id cho chuyến đang chạy, chuyến thứ hai bị từ chối.'], ['Sân bay giờ cao điểm, một ô có 5.000 xe?', 'Chia ô nhỏ hơn ở nơi đông, nơi vắng dùng ô lớn (quadtree, H3).'], ['Mất Redis vị trí thì sao?', 'Tài xế gửi lại sau 4 giây nên tự đầy lại. Chuyến đang chạy nằm trong SQL, không mất.']],
  },
  {
    id: 'ban-ve', ic: 'M3 7h18v3.500a1.500 1.500 0 000 3V17H3v-3.500a1.500 1.500 0 000-3zM14 7v2M14 11v2M14 15v2', name: 'Bán vé, flash sale', level: 3, tests: 'Tranh chấp, không bán lố, chịu sốc tải', brief: 'Thiết kế hệ thống mở bán 10.000 vé lúc 9 giờ sáng, một triệu người cùng bấm mua.',
    ask: [
      ['Có bao nhiêu vé, bao nhiêu người cùng vào?', 1, '10.000 vé, khoảng 1 triệu người trong phút đầu.'],
      ['Giữ chỗ bao lâu để thanh toán?', 1, 'Giữ 10 phút, quá hạn thì trả vé lại.'],
      ['Mỗi người mua tối đa mấy vé?', 1, 'Tối đa 4 vé.'],
      ['Thà bán thiếu hay thà bán lố?', 1, 'Tuyệt đối không bán lố.'],
      ['Vé in giấy hay vé điện tử?', 0, 'Không đổi thiết kế phần mở bán.'],
      ['Trang chờ có nhạc nền không?', 0, 'Không cần bàn hôm nay.'],
      ['Có hỗ trợ trình duyệt cũ không?', 0, 'Hỏi sau. Giờ hãy lo một triệu người ập vào.'],
    ],
    scope: { yes: ['Xem vé còn', 'Giữ chỗ 10 phút', 'Thanh toán, nhận vé'], no: ['Chọn ghế trên sơ đồ', 'Bán lại vé'], quality: ['Không bán lố một vé nào', 'Vào đông vẫn phản hồi, dù là phải xếp hàng'] },
    est: { dau: 1e6, per: 40, perL: 'Lần bấm mỗi người', perMax: 200, ratio: 3000, kb: 1, kbL: 'Cỡ một đơn', quiz: { q: 'Tính trung bình theo ngày thì QPS thấp, nhưng 40 triệu lượt bấm dồn vào vài phút đầu. Nên làm gì?', a: ['Phòng chờ và chặn bớt ngay từ cửa', 'Tính theo trung bình ngày là đủ máy', 'Cho mọi lượt bấm vào thẳng database'], ok: 0, why: '40 triệu lượt trong 5 phút là ~130 nghìn/giây, gấp ~100 lần giờ cao điểm tính ở trên. Chỉ có 10.000 vé nên hơn 99% sẽ trượt: chặn ngay ở cửa.' } },
    api: ['POST /queue → {vị trí, token}', 'POST /holds {event_id, qty} → {hold_id, hết hạn lúc}', 'POST /orders {hold_id, idempotency_key}'], data: ['inventory(event_id, còn lại)', 'holds(id, user_id, qty, expires_at)', 'orders(id, hold_id duy nhất, status)'],
    dataQuiz: { q: 'Trừ vé thế nào để không bao giờ xuống âm?', a: ['Trừ có điều kiện, nguyên tử: chỉ trừ khi còn đủ', 'Đọc số còn lại, kiểm tra ở code, rồi ghi số mới', 'Trừ thoải mái, cuối ngày đối soát lại sau'], ok: 0, why: 'Đọc rồi ghi có khe hở: hai máy cùng thấy còn 1 vé. UPDATE … SET n = n - 4 WHERE n >= 4, hoặc script Lua trong Redis vừa kiểm tra vừa trừ.' },
    rubric: [...front, { ...need('gw', 'Chặn bớt ở cửa', 'Một triệu người, 10.000 vé. Cho cả triệu vào trong à?', 'Gateway: phòng chờ, giới hạn lượt gọi, chặn bot.', 'rate-limiting', 3), alt: /phòng chờ|phong cho|wait/i }, need('cache', 'Đếm vé trong RAM', 'Mọi lượt giữ chỗ cùng trừ một dòng SQL. Đông quá thì sao?', 'Trừ nguyên tử trong Redis. Nếu phòng chờ thả đủ chậm thì UPDATE có điều kiện trong SQL cũng được.', 'distributed-lock', 1), link('svc', 'cache', 'Giữ chỗ trước, ghi đơn sau', 'Service giữ chỗ hỏi ai xem còn vé?', 'Nối service với Redis tồn kho.', 'distributed-lock', 1), need('queue', 'Xếp hàng đơn mua', 'Database ghi chậm hơn khách bấm. Đệm bằng gì?', 'Đơn giữ được chỗ thì vào queue, worker ghi theo sức database.', 'message-queue', 1), link('queue', 'worker|svc', 'Worker xử lý đơn', 'Ai rút đơn ra khỏi hàng?', 'Nối queue với worker.', 'message-queue', 1), need('sql', 'Sổ đơn chắc chắn', 'Đơn và tiền có được phép mất không?', 'SQL với transaction là nguồn sự thật.', 'transactions', 3), need('ext', 'Cổng thanh toán', 'Khách trả tiền qua đâu?', 'Cổng thanh toán bên ngoài, kèm idempotency key.', 'idempotency', 1)],
    waste: { search: 'Một sự kiện, không cần máy tìm kiếm.' },
    sample: { n: [['a', 'client', 0, 1], ['i', 'cdn', 1, 0, 'Trang tĩnh'], ['b', 'gw', 1, 1, 'Phòng chờ'], ['c', 'svc', 2, 1, 'Giữ chỗ'], ['d', 'cache', 2, 0, 'Vé còn'], ['e', 'queue', 3, 1, 'Đơn'], ['f', 'worker', 3, 2, 'Xử lý đơn'], ['g', 'sql', 4, 1, 'orders'], ['h', 'ext', 4, 2, 'Thanh toán']], e: ['ab', 'ai', 'bc', 'cd', 'ce', 'ef', 'fg', 'fh'] },
    walk: ['Cửa: trang tĩnh từ CDN, gateway phát số thứ tự và thả vào từng đợt.', 'Giữ chỗ: trừ nguyên tử trong Redis, có hạn 10 phút.', 'Mua: đơn vào queue, worker trừ vé và ghi đơn chờ trả trong SQL, rồi mới thu tiền.'],
    deep: [['Khách giữ chỗ rồi bỏ đi?', 'Hold có hạn, hết thì cộng vé lại một lần duy nhất. Khách đã bấm trả tiền thì đổi sang trạng thái đang trả, không cho hết hạn giữa chừng.'], ['Redis chết đúng lúc 9 giờ?', 'Có bản sao để chuyển, nhưng có thể mất vài lượt giữ cuối. Vẫn không lố vì SQL trừ vé có điều kiện trước khi thu tiền.'], ['Đã trừ tiền nhưng ghi đơn lỗi?', 'Cùng idempotency key thử lại. Vẫn hỏng thì hoàn tiền tự động, và có việc đối soát hằng giờ với cổng thanh toán.'], ['Chặn bot thế nào?', 'Giới hạn theo tài khoản và IP, token phòng chờ dùng một lần, xếp hàng ngẫu nhiên thay vì ai nhanh hơn.']],
  },
  {
    id: 'thanh-toan', ic: 'M3 4h2.500l2 11h10l2-8H6.200M9 19.500h.01M16.500 19.500h.01', name: 'Đặt hàng, thanh toán', level: 3, tests: 'Không trừ tiền hai lần, saga, đối soát', brief: 'Thiết kế luồng đặt hàng của trang thương mại điện tử: giữ hàng, thu tiền, báo giao.',
    ask: [
      ['Tự xử lý thẻ hay qua cổng thanh toán?', 1, 'Qua cổng bên ngoài. Mình không lưu số thẻ.'],
      ['Bấm thanh toán hai lần thì sao?', 1, 'Chỉ được trừ tiền một lần.'],
      ['Thu tiền rồi mà hết hàng thì sao?', 1, 'Tự hoàn tiền và báo khách.'],
      ['Đơn cần xong ngay hay chờ được?', 1, 'Khách thấy "đang xử lý", vài giây sau có kết quả.'],
      ['Có làm trang giới thiệu công ty không?', 0, 'Ngoài phạm vi luồng đặt hàng.'],
      ['Email hóa đơn dùng phông gì?', 0, 'Không liên quan thiết kế hệ thống.'],
      ['Có cần tự làm một ví điện tử không?', 0, 'Không. Giữ phạm vi ở đặt hàng.'],
    ],
    scope: { yes: ['Tạo đơn', 'Giữ hàng và thu tiền', 'Hoàn tiền khi hỏng'], no: ['Giỏ hàng', 'Gợi ý sản phẩm'], quality: ['Không trừ tiền hai lần', 'Không mất đơn, dò lại được từng bước'] },
    est: { dau: 5e6, per: 20, perL: 'Lượt xem đơn, sản phẩm mỗi người', perMax: 100, ratio: 50, kb: 3, kbL: 'Cỡ một đơn', quiz: { q: 'Ghi chỉ vài chục đơn mỗi giây, nhưng mỗi đơn là tiền thật. Ưu tiên gì?', a: ['Đúng tuyệt đối: transaction, sổ cái, đối soát', 'Shard database để ghi nhanh hơn nữa', 'Ghi vào cache trước cho nhanh, lưu sau'], ok: 0, why: 'Một SQL mạnh chịu được mức ghi này rất nhẹ. Khó ở chỗ đúng, không ở chỗ nhanh.' } },
    api: ['POST /orders (Idempotency-Key) → 202 {order_id}', 'GET /orders/{id} → {status}', 'POST /webhooks/payment (có chữ ký)'], data: ['orders(id, user_id, status, total)', 'payments(id, order_id, idempotency_key duy nhất, status)', 'outbox(id, sự kiện, đã gửi chưa)'],
    dataQuiz: { q: 'Ghi đơn vào database và gửi sự kiện vào queue. Làm sao để không mất một trong hai?', a: ['Ghi sự kiện vào bảng outbox cùng transaction với đơn', 'Gửi queue trước rồi ghi database ngay sau đó', 'Ghi database trước, gửi queue lỗi thì bỏ qua'], ok: 0, why: 'Hai hệ thống không chung transaction, máy chết ở giữa là lệch. Outbox ghi cùng một transaction, tiến trình khác đọc ra và gửi sau.' },
    rubric: [...front, need('sql', 'Đơn và tiền ở SQL', 'Đơn hàng và khoản thu phải cùng đúng. Kho nào có transaction?', 'SQL, với khóa duy nhất cho idempotency_key.', 'transactions', 3), need('ext', 'Cổng thanh toán', 'Số thẻ của khách đi đâu?', 'Thẳng tới cổng thanh toán, mình chỉ giữ mã giao dịch.', 'circuit-breaker'), link('svc|worker', 'ext', 'Có bước gọi cổng thanh toán', 'Ai gọi cổng, và nếu cổng trả lời chậm?', 'Service thanh toán gọi, có timeout, retry cùng idempotency key.', 'retry'), need('queue', 'Nối các bước của đơn', 'Thu tiền xong còn trừ kho, báo giao, gửi email. Một bước hỏng thì cả đơn hỏng?', 'Queue sự kiện, hoặc một bộ điều phối gọi từng bước. Bước hỏng thì thử lại, hỏng hẳn thì hoàn tác.', 'saga'), link('queue', 'worker|svc', 'Có bên nhận sự kiện', 'Sự kiện đặt hàng do ai nhận?', 'Kho hàng, giao hàng, email cùng nghe từ queue.', 'pub-sub', 1), need('mon', 'Theo dõi và đối soát', 'Cổng nói đã thu, mình nói chưa. Làm sao biết?', 'Đối soát định kỳ và cảnh báo khi lệch.', 'observability', 1)],
    waste: { search: 'Tìm sản phẩm nằm ngoài luồng này.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'gw', 0, 0], ['c', 'svc', 1, 0, 'Đơn hàng'], ['d', 'sql', 2, 0, 'orders + outbox'], ['k', 'worker', 2, 1, 'Gửi outbox'], ['e', 'queue', 3, 1, 'Sự kiện đơn'], ['f', 'svc', 3, 0, 'Thanh toán'], ['g', 'ext', 4, 1, 'Cổng thanh toán'], ['h', 'svc', 4, 2, 'Kho hàng'], ['i', 'worker', 3, 2, 'Email, giao'], ['j', 'mon', 1, 1, 'Đối soát']], e: ['ab', 'bc', 'cd', 'dk', 'ke', 'ef', 'fd', 'fg', 'eh', 'ei', 'cj'] },
    walk: ['Đặt: ghi đơn và outbox trong một transaction, trả 202. Worker đọc outbox, gửi vào queue.', 'Saga: giữ hàng, thu tiền, báo giao. Bước nào hỏng thì hoàn tác các bước trước.', 'Đối soát: mỗi giờ so sổ của mình với sổ của cổng.'],
    deep: [['Gọi cổng bị timeout, đã trừ tiền chưa?', 'Không biết được. Hỏi lại trạng thái hoặc gọi lại với cùng idempotency key, không tạo khoản mới.'], ['Vì sao không dùng một transaction chung cho cả ba dịch vụ?', 'Two-phase commit giữ khóa lâu và kẹt khi một bên chết, cổng ngoài lại không hỗ trợ. Saga hợp hơn.'], ['Webhook báo tới hai lần?', 'Lưu event_id đã xử lý, thấy lại thì trả 200 và bỏ qua. Luôn kiểm chữ ký.']],
  },
  {
    id: 'thong-bao', ic: 'M6 16V11a6 6 0 0112 0v5l1.500 2h-15zM10 21h4', name: 'Gửi thông báo', level: 1, tests: 'Queue theo kênh, retry, không gửi trùng', brief: 'Thiết kế hệ thống gửi push, SMS và email cho hàng chục triệu người dùng.',
    ask: [
      ['Có những kênh nào?', 1, 'Push, SMS và email.'],
      ['Có tin gấp và tin không gấp không?', 1, 'Có. Mã OTP phải đi ngay, khuyến mãi chờ được.'],
      ['Người dùng có tắt được từng loại không?', 1, 'Có, phải tôn trọng lựa chọn đó.'],
      ['Gửi trùng có sao không?', 1, 'Rất phiền. Cố gắng không trùng.'],
      ['Có tự làm nhà mạng để gửi SMS không?', 0, 'Không. Dùng nhà cung cấp có sẵn.'],
      ['Tiếng chuông thông báo là gì?', 0, 'Không thuộc thiết kế hệ thống.'],
      ['Email nên có mấy hình?', 0, 'Đội nội dung quyết định.'],
    ],
    scope: { yes: ['Gửi push, SMS, email', 'Tùy chọn nhận tin', 'Theo dõi đã gửi hay hỏng'], no: ['Trình soạn chiến dịch', 'Chat hai chiều'], quality: ['OTP tới trong ~10 giây', 'Nhà cung cấp chết vẫn không mất tin'] },
    est: { dau: 3e7, per: 5, perL: 'Thông báo mỗi người', perMax: 50, ratio: 1, kb: 1, kbL: 'Cỡ một thông báo', quiz: { q: 'Khuyến mãi gửi 30 triệu người cùng lúc, còn OTP phải đi ngay. Xếp thế nào?', a: ['Tách queue riêng theo mức gấp', 'Chung một queue, ai tới trước đi trước', 'Gửi đồng bộ từng người một cho chắc'], ok: 0, why: 'Chung hàng thì OTP đứng sau 30 triệu tin khuyến mãi. Tách hàng, mỗi hàng có nhóm worker riêng.' } },
    api: ['POST /notifications {user_id, type, data, dedupe_key} → 202', 'PUT /users/{id}/preferences', 'POST /webhooks/{provider} (đã nhận, bị trả lại)'], data: ['preferences(user_id, loại, kênh, bật/tắt)', 'devices(user_id, token, nền tảng)', 'log(id, dedupe_key duy nhất, kênh, trạng thái), chia theo ngày, giữ 30 ngày'],
    dataQuiz: { q: 'Worker gửi xong rồi chết trước khi báo queue. Tin sẽ được giao lại. Tránh gửi hai lần?', a: ['Kiểm tra dedupe_key trong kho trước khi gửi', 'Tắt giao lại, chấp nhận mất tin', 'Cho mỗi tin chờ một phút rồi mới gửi'], ok: 0, why: 'Queue thường giao ít nhất một lần nên phải tự chống trùng. Vẫn còn khe nhỏ giữa lúc gửi và lúc ghi: OTP thà trùng, khuyến mãi thà thiếu.' },
    rubric: [need('client|svc', 'Có bên gọi', 'Ai là bên muốn gửi thông báo?', 'Dịch vụ khác gọi tới. Đặt khối Người dùng làm bên gọi.', 'client-server', 1), front[1], flow([['svc'], ['queue'], ['worker', 'svc'], ['ext']], 'Service nhận → Queue → Worker → Nhà cung cấp.'), hasDb, need('queue', 'Queue trước khi gửi', 'Nhà cung cấp SMS chậm 5 giây. Bên gọi có phải chờ không?', 'Nhận yêu cầu, bỏ vào queue, trả 202 ngay.', 'message-queue', 3), link('queue', 'worker|svc', 'Worker theo kênh', 'Ai lấy tin ra gửi, và SMS hỏng có kéo email hỏng theo?', 'Mỗi kênh một queue và một nhóm worker.', 'message-queue', 3), need('ext', 'Nhà cung cấp gửi tin', 'Push tới điện thoại đi qua ai?', 'APNs, FCM, nhà cung cấp SMS và email.', 'circuit-breaker'), link('worker|svc', 'ext', 'Worker gọi nhà cung cấp', 'Khối nào nói chuyện với nhà cung cấp?', 'Worker, với timeout, retry lùi dần và hàng tin chết (dead letter queue).', 'retry'), need('cache|gw', 'Giới hạn số tin', 'Một lỗi vòng lặp gửi 500 tin cho một người thì sao?', 'Đếm theo người trong Redis và chặn khi quá ngưỡng.', 'rate-limiting', 1)],
    waste: { search: 'Không có gì để tìm theo từ.', cdn: 'Không có file tĩnh nào cần phát.' },
    sample: { n: [['a', 'client', 0, 1, 'Dịch vụ gọi'], ['b', 'lb', 1, 1], ['c', 'svc', 2, 1, 'Thông báo'], ['d', 'sql', 2, 0, 'Tùy chọn, log'], ['e', 'cache', 2, 2, 'Đếm lượt'], ['f', 'queue', 3, 0, 'Gấp: OTP'], ['g', 'queue', 3, 2, 'Khuyến mãi'], ['h', 'worker', 4, 0, 'Gửi gấp'], ['i', 'worker', 4, 2, 'Gửi thường'], ['j', 'ext', 5, 1, 'APNs, SMS, email']], e: ['ab', 'bc', 'cd', 'ce', 'cf', 'cg', 'fh', 'gi', 'hj', 'ij'] },
    walk: ['Nhận: kiểm tra tùy chọn và số lượt, ghi log, bỏ vào queue đúng mức gấp.', 'Gửi: worker gọi nhà cung cấp, lỗi tạm thời thì thử lại lùi dần.', 'Hỏng hẳn: chuyển sang hàng tin chết, cảnh báo người trực.'],
    deep: [['Nhà cung cấp SMS sập?', 'Cầu dao ngắt, chuyển sang nhà cung cấp thứ hai. Tin vẫn nằm trong queue nên không mất.'], ['Token thiết bị đã hết hạn?', 'Nhà cung cấp trả lỗi token hỏng thì xóa khỏi bảng devices, đừng thử lại.'], ['Gửi 30 triệu tin theo giờ địa phương?', 'Chia lô theo múi giờ, hẹn giờ từng lô và thả đều để khỏi vượt hạn mức của nhà cung cấp.']],
  },
  {
    id: 'luu-file', ic: 'M3 6h6l2 2.500h10V19H3zM12 16v-4.500M10 13.300l2-2 2 2', name: 'Lưu và đồng bộ file', level: 3, tests: 'Chia khúc, metadata, đồng bộ thiết bị', brief: 'Thiết kế dịch vụ kiểu Google Drive: tải file lên, đồng bộ giữa các thiết bị, chia sẻ.',
    ask: [
      ['File lớn nhất bao nhiêu?', 1, 'Tới 10 GB.'],
      ['Sửa một chỗ nhỏ có phải tải lại cả file?', 1, 'Không nên. Chỉ tải phần thay đổi.'],
      ['Hai máy cùng sửa một file thì sao?', 1, 'Giữ cả hai bản, báo người dùng tự chọn.'],
      ['Có xem lại phiên bản cũ không?', 1, 'Có, trong 30 ngày.'],
      ['Biểu tượng thư mục hình gì?', 0, 'Đội thiết kế lo.'],
      ['Có soạn thảo văn bản cùng lúc không?', 0, 'Đó là một bài khác. Hôm nay chỉ lưu và đồng bộ.'],
      ['Đĩa cứng nên mua hãng nào?', 0, 'Dùng object storage, khỏi lo phần cứng.'],
    ],
    scope: { yes: ['Tải lên, tải xuống', 'Đồng bộ nhiều thiết bị', 'Chia sẻ, phiên bản cũ'], no: ['Soạn thảo cùng lúc', 'Tìm trong nội dung'], quality: ['Không bao giờ mất file', 'Thiết bị khác thấy thay đổi sau vài giây'] },
    est: { dau: 1e7, per: 10, perL: 'Lần mở, sửa file mỗi người', perMax: 100, ratio: 5, kb: 500, kbL: 'Cỡ trung bình mỗi lần ghi', quiz: { q: 'Mỗi năm thêm hàng nghìn TB file, còn thông tin file thì bé xíu. Tách thế nào?', a: ['File ở object storage, thông tin ở SQL', 'Cả hai để chung trong SQL cho đồng nhất', 'Cả hai để trong Redis cho nhanh'], ok: 0, why: 'File lớn cần rẻ và bền. Cây thư mục, quyền, phiên bản cần transaction và truy vấn.' } },
    api: ['POST /files {name, size, chunks[mã băm]} → {khúc còn thiếu, upload_urls}', 'POST /files/{id}/commit {version}', 'GET /changes?cursor=…'], data: ['files(id, owner_id, parent_id, name, version)', 'chunks(hash khóa chính, đường dẫn, số nơi dùng)', 'versions(file_id, version, danh sách hash)'],
    dataQuiz: { q: 'Cắt file thành khúc 4 MB và đặt tên khúc bằng mã băm nội dung. Được gì?', a: ['Chỉ tải khúc đổi, khúc trùng lưu một lần', 'File tự động nhỏ đi một nửa khi lưu', 'Không cần database để lưu thông tin nữa'], ok: 0, why: 'Cùng nội dung thì cùng mã băm: sửa đè một chỗ chỉ đẩy một khúc, khúc trùng dùng chung. Chèn vào đầu file thì mọi khúc sau bị lệch, muốn tránh phải cắt theo nội dung.' },
    rubric: [...front, need('blob', 'Khúc file ở object storage', 'Hàng nghìn TB cất ở đâu cho rẻ và bền?', 'Object storage, tên khúc là mã băm.', 'object-storage', 3), link('client', 'blob|cdn', 'App đẩy thẳng lên kho', 'Khúc 4 MB có cần đi vòng qua máy chủ API?', 'API cấp URL ký sẵn, app đẩy và tải thẳng với kho.', 'object-storage', 2), need('sql', 'Thông tin file ở SQL', 'Đổi tên thư mục, chia quyền, tăng phiên bản cùng lúc. Kho nào?', 'SQL với transaction.', 'transactions'), need('queue', 'Loan báo thay đổi', 'File vừa đổi trên laptop. Ai báo cho điện thoại?', 'Bắn sự kiện thay đổi vào queue.', 'pub-sub', 2), need('ws', 'Đẩy tin cho thiết bị khác', 'Điện thoại biết có thay đổi bằng cách nào mà không phải hỏi liên tục?', 'Giữ kết nối mở (WebSocket hoặc long polling), nhận tin rồi mới kéo thay đổi.', 'realtime'), link('client', 'ws', 'Thiết bị nối tới máy WebSocket', 'Điện thoại chạm vào máy WebSocket bằng đường nào?', 'Thiết bị → Load balancer → WebSocket, giữ đường dây mở.', 'realtime', 1)],
    waste: {},
    sample: { n: [['a', 'client', 0, 1, 'Thiết bị'], ['b', 'lb', 0, 2], ['c', 'svc', 1, 1, 'Thông tin file'], ['d', 'sql', 2, 1, 'files, versions'], ['e', 'blob', 1, 0, 'Khúc file'], ['f', 'queue', 2, 2, 'Có thay đổi'], ['g', 'ws', 1, 2, 'Báo thiết bị']], e: ['ab', 'bc', 'cd', 'ae', 'ce', 'cf', 'fg', 'bg'] },
    walk: ['Lên: app cắt khúc, gửi danh sách mã băm, chỉ đẩy khúc kho chưa có.', 'Chốt: ghi phiên bản mới trong một transaction, bắn sự kiện.', 'Xuống: thiết bị khác nhận tin, hỏi thay đổi từ cursor cuối, tải khúc thiếu.'],
    deep: [['Hai máy cùng sửa khi offline?', 'Khi chốt, kiểm tra phiên bản gốc. Lệch thì lưu thành bản xung đột, không ghi đè.'], ['Xóa file thì xóa khúc luôn?', 'Khúc có thể đang được file khác dùng. Đếm số nơi dùng, việc dọn rác chạy nền xóa khúc về 0.'], ['Làm sao không mất file?', 'Object storage chép nhiều bản ở nhiều khu. Metadata có bản sao và sao lưu, thử khôi phục định kỳ.']],
  },
  {
    id: 'goi-y', ic: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21M8 9h5M8 12h3', name: 'Gợi ý khi gõ', level: 2, tests: 'Độ trễ cực thấp, tính sẵn, cập nhật nền', brief: 'Thiết kế ô tìm kiếm gợi ý 5 từ khóa phổ biến ngay khi người dùng đang gõ.',
    ask: [
      ['Gợi ý xếp theo gì?', 1, 'Theo độ phổ biến trong 7 ngày gần nhất.'],
      ['Phải trả lời nhanh cỡ nào?', 1, 'Dưới 100 ms, tính cả đường mạng.'],
      ['Từ khóa mới hot bao lâu thì phải hiện?', 1, 'Trong vòng 1 giờ là được.'],
      ['Có sửa lỗi gõ không?', 1, 'Bản đầu chưa cần, chỉ khớp phần đầu.'],
      ['Ô tìm kiếm rộng bao nhiêu pixel?', 0, 'Không ảnh hưởng tới hệ thống.'],
      ['Có làm luôn trang kết quả không?', 0, 'Không, chỉ phần gợi ý.'],
      ['Có hỗ trợ giọng nói không?', 0, 'Ngoài phạm vi.'],
    ],
    scope: { yes: ['5 gợi ý theo phần đầu đã gõ', 'Cập nhật theo độ phổ biến'], no: ['Sửa lỗi gõ', 'Gợi ý riêng từng người'], quality: ['Dưới 100 ms', 'Hỏng thì ẩn gợi ý, tìm kiếm vẫn chạy'] },
    est: { dau: 5e7, per: 80, perL: 'Lần gõ phím gửi đi mỗi người', perMax: 200, ratio: 10, kb: .05, kbL: 'Cỡ một từ khóa ghi lại', quiz: { q: 'Mỗi phím gõ là một yêu cầu, đỉnh ~140 nghìn mỗi giây, phải dưới 100 ms. Làm sao?', a: ['Tính sẵn top 5 cho mỗi phần đầu, để trong RAM', 'SELECT … LIKE rồi đếm và sắp xếp mỗi lần gõ', 'Tăng thêm máy database cho tới khi đủ nhanh'], ok: 0, why: 'Gom và xếp hạng là việc nặng, làm trước ở nền. Lúc gõ chỉ còn tra một khóa trong RAM.' } },
    api: ['GET /suggest?q=tra → {items:[5]}, Cache-Control: max-age=60', 'POST /search-events (gửi theo lô)'], data: ['prefix:"tra" → [5 từ khóa] trong Redis', 'counts(từ khóa, giờ, số lần)'],
    dataQuiz: { q: 'Cấu trúc nào hợp để tra theo phần đầu?', a: ['Trie, mỗi nút giữ sẵn top 5', 'Bảng băm theo cả từ khóa đầy đủ', 'Danh sách từ khóa xếp theo ngày tạo'], ok: 0, why: 'Trie đi theo từng ký tự, tới nút là có luôn top 5. Trải phẳng thành prefix → top 5 trong Redis cũng là ý đó.' },
    rubric: [...front.slice(0, 2), flow([['client'], ['lb', 'gw', 'cdn'], ['svc'], ['cache', 'search', 'blob']], 'Người dùng → Load balancer → Service gợi ý → Kho gợi ý.'), need('cache|search|blob', 'Kho gợi ý trong RAM', 'Mỗi phím gõ chỉ có chưa tới 100 ms. Đọc từ đâu?', 'Bảng prefix → top 5 trong Redis, hoặc trie trong RAM của service, nạp từ object storage.', 'caching', 3), link('svc', 'cache|search|blob', 'Service tra thẳng kho gợi ý', 'Service lấy top 5 từ đâu?', 'Nối service với kho gợi ý.', 'search'), need('queue', 'Thu lượt tìm qua queue', 'Biết từ nào hot bằng cách nào mà không làm chậm người tìm?', 'Ghi sự kiện tìm vào queue.', 'message-queue', 2), link('queue', 'worker', 'Worker đếm và xếp hạng', 'Ai tính top 5 mới mỗi giờ?', 'Worker gom theo giờ, dựng lại bảng gợi ý.', 'message-queue', 2), link('worker', 'cache|search|nosql|blob|sql', 'Kết quả đổ về kho gợi ý', 'Tính xong thì đưa kết quả đi đâu?', 'Worker ghi bảng mới rồi tráo một lần, không sửa từng dòng.', 'cache-invalidation', 2)],
    waste: { ws: 'Mỗi lần gõ là một HTTP nhỏ, cache được. WebSocket thì không cache ở CDN được.', ext: 'Không cần bên ngoài.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'lb', 1, 1], ['c', 'svc', 2, 1, 'Gợi ý'], ['d', 'cache', 3, 1, 'prefix → top 5'], ['e', 'queue', 2, 2, 'Lượt tìm'], ['f', 'worker', 3, 2, 'Đếm theo giờ'], ['g', 'nosql', 4, 2, 'counts']], e: ['ab', 'bc', 'cd', 'ce', 'ef', 'fg', 'fd'] },
    walk: ['Gõ: app chờ ~100 ms ngừng tay rồi mới gọi, kết quả được cache 60 giây.', 'Tra: prefix → top 5 trong RAM, không tính toán gì.', 'Nền: worker đếm lượt tìm theo giờ, dựng bảng mới rồi tráo.'],
    deep: [['Từ khóa xấu lọt vào gợi ý?', 'Lọc bằng danh sách chặn ngay khi dựng bảng, và có đường gỡ khẩn cấp ở lớp trả kết quả.'], ['Dữ liệu quá lớn cho một máy?', 'Chia theo phần đầu. Đừng chia đều theo chữ cái vì chữ t đông hơn chữ x. Hãy chia theo tải thực.'], ['Giảm số yêu cầu từ app?', 'Chờ ngừng gõ, bỏ yêu cầu cũ khi có phím mới, nhớ kết quả ở trình duyệt.']],
  },
  {
    id: 'web-crawler', ic: 'M12 9a3 3 0 100 6 3 3 0 000-6zM9.500 10.500L4 7M9.500 13.500L4 17M14.500 10.500L20 7M14.500 13.500L20 17M11 9l-2-5M13 9l2-5M11 15l-2 5M13 15l2 5', name: 'Web crawler', level: 2, tests: 'Hàng đợi URL, chống trùng, lịch sự', brief: 'Thiết kế con bọ tải về một tỷ trang web mỗi tháng để làm chỉ mục tìm kiếm.',
    ask: [
      ['Bao nhiêu trang mỗi tháng, giữ bao lâu?', 1, 'Một tỷ trang mỗi tháng, giữ 5 năm.'],
      ['Chỉ lấy HTML hay cả ảnh, PDF?', 1, 'Chỉ HTML.'],
      ['Có tải lại trang đã đổi không?', 1, 'Có, trang hay đổi thì ghé thường xuyên hơn.'],
      ['Có phải tôn trọng robots.txt không?', 1, 'Bắt buộc, và không gọi dồn vào một trang.'],
      ['Kết quả tìm kiếm hiển thị ra sao?', 0, 'Phần đó là hệ thống khác.'],
      ['Con bọ tên gì?', 0, 'Đặt sau cũng được.'],
      ['Có cần làm app di động không?', 0, 'Không có người dùng cuối ở đây.'],
    ],
    scope: { yes: ['Tải HTML từ danh sách gốc', 'Lần theo link mới', 'Bỏ trang trùng'], no: ['Xếp hạng tìm kiếm', 'Tải ảnh, video'], quality: ['Lịch sự với từng trang web', 'Máy chết thì chạy tiếp, không làm lại từ đầu'] },
    est: { dau: 3.3e7, flat: 1, dauL: 'Trang tải mỗi ngày', per: 1, perL: 'Lần tải mỗi trang', perMax: 5, ratio: 1, kb: 100, kbL: 'Cỡ một trang HTML', quiz: { q: 'Khoảng 400 trang/giây, mỗi trang chờ mạng cả giây. Một luồng tải tuần tự có kịp không?', a: ['Không, cần nhiều worker tải song song', 'Kịp, vì 400 trang mỗi giây là ít', 'Kịp nếu database đủ nhanh'], ok: 0, why: 'Thời gian chủ yếu là chờ mạng. Cần ~400 lượt tải cùng lúc, chia ra vài máy chạy bất đồng bộ là được.' } },
    api: ['Nội bộ: lấy lô URL tới hạn từ frontier', 'Nội bộ: báo xong {url, status, content_hash, links[]}'], data: ['urls(url_hash khóa chính, host, lần tải cuối, lần tải tới)', 'Trang HTML nén ở object storage', 'Bloom filter: URL đã thấy'],
    dataQuiz: { q: 'Kiểm tra một URL đã thấy chưa trong hàng chục tỷ URL, sao cho nhẹ RAM?', a: ['Bloom filter, chấp nhận nhầm một chút', 'Mảng chứa tất cả URL, dò lần lượt', 'Hỏi thẳng trang web đó xem đã ghé chưa'], ok: 0, why: 'Bloom filter nói "chưa thấy" thì chắc chắn đúng, nói "thấy rồi" thì nhầm khoảng 1%: bỏ sót một ít trang, đổi lại chỉ vài chục GB RAM.' },
    rubric: [
      need('queue', 'Hàng đợi URL (frontier)', 'Mỗi trang đẻ thêm 50 link. Danh sách phải ghé nằm ở đâu?', 'Queue URL, chia theo mức ưu tiên và theo tên miền.', 'message-queue', 3), need('worker|svc', 'Nhóm worker tải trang', 'Ai đi tải trang?', 'Nhiều worker chạy song song.', 'horizontal-scaling', 3), link('queue', 'worker|svc', 'Worker lấy URL từ hàng đợi', 'Worker biết tải gì tiếp theo từ đâu?', 'Nối queue với worker.', 'message-queue'),
      need('ext', 'Trang web bên ngoài', 'Con bọ nói chuyện với ai ngoài kia?', 'Các trang web. Đọc robots.txt và chờ giữa hai lần gọi.', 'rate-limiting'), need('dns', 'DNS có cache', 'Mỗi trang phải hỏi địa chỉ một lần. 400 lần mỗi giây thì sao?', 'Tự giữ cache DNS, nếu không DNS thành nút cổ chai.', 'dns', 1), need('blob', 'Kho HTML', '100 TB HTML mỗi tháng cất ở đâu?', 'Object storage, nén lại.', 'object-storage', 3), need('cache', 'Lọc URL đã thấy', 'Trang A link sang B, B link lại A. Làm sao khỏi chạy vòng?', 'Tập URL đã thấy hoặc Bloom filter trong RAM.', 'caching', 2), need('nosql|sql', 'Sổ trạng thái URL', 'Máy khởi động lại thì làm sao biết đã tải tới đâu?', 'Lưu trạng thái và lịch ghé lại từng URL.', 'sharding'),
      flow([['queue'], ['worker', 'svc'], ['blob', 'nosql', 'sql']], 'Queue URL → Worker tải → kho HTML và sổ trạng thái, link mới quay lại queue.')],
    waste: { ws: 'Tải trang bằng HTTP thường.', cdn: 'Mình đi tải về, không phát ra.' },
    sample: { n: [['a', 'queue', 0, 1, 'Frontier URL'], ['b', 'worker', 1, 1, 'Tải trang'], ['c', 'dns', 1, 0, 'Cache DNS'], ['d', 'ext', 2, 0, 'Trang web'], ['e', 'blob', 2, 1, 'Kho HTML'], ['f', 'queue', 2, 2, 'Chờ bóc link'], ['g', 'worker', 1, 2, 'Bóc link'], ['h', 'cache', 0, 2, 'URL đã thấy'], ['i', 'nosql', 0, 0, 'Trạng thái URL']], e: ['ab', 'bc', 'bd', 'be', 'bf', 'fg', 'gh', 'ga', 'ge', 'bi'] },
    walk: ['Tải: worker lấy URL tới hạn, tra DNS trong cache, tải HTML.', 'Lưu: nén vào kho, ghi trạng thái và mã băm nội dung.', 'Bóc link: link chưa thấy thì quay lại frontier.'],
    deep: [['Lịch sự với trang web thế nào?', 'Mỗi tên miền một hàng con, một worker phụ trách, chờ giữa hai lần gọi, đọc robots.txt.'], ['Trang lịch bấm “tháng sau” mãi không hết, sinh link vô tận?', 'Giới hạn độ sâu và số trang mỗi tên miền, phát hiện mẫu URL lặp.'], ['Nhiều trang nội dung y hệt?', 'So mã băm nội dung. Gần giống thì dùng SimHash, chỉ giữ một bản.']],
  },
  {
    id: 'rate-limiter', ic: 'M4 17a8 8 0 1116 0M12 17l4-6M4 17h2M18 17h2M12 9v1.500', name: 'Rate limiter', level: 1, tests: 'Đếm dùng chung, thuật toán, hỏng thì sao', brief: 'Thiết kế bộ giới hạn lượt gọi cho API chạy trên nhiều máy: mỗi khách tối đa 100 lượt mỗi phút.',
    ask: [
      ['Giới hạn theo gì: IP, tài khoản hay API key?', 1, 'Theo API key, khách chưa đăng nhập thì theo IP.'],
      ['API chạy mấy máy?', 1, 'Khoảng 50 máy sau load balancer.'],
      ['Bộ đếm hỏng thì chặn hết hay cho qua hết?', 1, 'Cho qua, và báo động. API quan trọng hơn.'],
      ['Có cho dồn lượt trong chốc lát không?', 1, 'Có, dồn nhẹ được nhưng trung bình không vượt.'],
      ['Thông báo lỗi có cần hình minh họa không?', 0, 'Mã 429 là đủ.'],
      ['Có cần trang đăng ký tài khoản không?', 0, 'Đã có sẵn, ngoài phạm vi.'],
      ['Tôi viết test bằng công cụ gì?', 0, 'Tùy bạn, để sau.'],
    ],
    scope: { yes: ['Đếm lượt theo khách', 'Vượt thì trả 429', 'Đổi luật không cần deploy'], no: ['Tính tiền theo lượt', 'Chống DDoS tầng mạng'], quality: ['Thêm dưới 5 ms mỗi yêu cầu', 'Đếm đúng trên mọi máy'] },
    est: { dau: 1e6, per: 500, dauL: 'Khách gọi API mỗi ngày', perL: 'Lượt gọi mỗi khách', perMax: 5000, live: 1, kb: .1, kbL: 'Cỡ một bộ đếm', quiz: { q: 'Có 50 máy API, mỗi máy tự đếm trong RAM của mình. Khách sẽ gọi được bao nhiêu?', a: ['Tới 50 lần giới hạn, nên phải đếm ở chỗ chung', 'Đúng giới hạn, vì load balancer chia đều', 'Ít hơn giới hạn, vì máy nào cũng đếm trùng'], ok: 0, why: 'Mỗi máy chỉ thấy phần của mình. Đếm chung ở Redis thì cả 50 máy cùng nhìn một con số.' } },
    api: ['Mọi yêu cầu → 200 hoặc 429', 'Header: Retry-After, X-RateLimit-Remaining', 'PUT /rules/{plan} {limit, window}'], data: ['Redis: bucket:{api_key} → {token còn, lần nạp cuối}, có TTL', 'rules(plan, limit, window) ở SQL, cache tại gateway'],
    dataQuiz: { q: 'Thuật toán nào cho dồn lượt trong chốc lát mà trung bình vẫn giữ?', a: ['Token bucket: xô nạp đều, mỗi lượt lấy một token', 'Fixed window: đếm lại từ 0 mỗi đầu phút', 'Chặn một phút sau mỗi lượt gọi'], ok: 0, why: 'Fixed window bị lách ở ranh giới: 100 lượt cuối phút này và 100 lượt đầu phút sau. Token bucket chỉ cho dồn tới cỡ xô, nên đặt xô nhỏ, ví dụ 20 lượt.' },
    rubric: [front[0], need('gw|lb', 'Chặn ở cửa', 'Nên chặn trước hay sau khi yêu cầu đã chạy vào service?', 'Ở API gateway, hoặc middleware chạy đầu tiên trong API. Càng sớm càng rẻ.', 'api-gateway', 3), need('cache', 'Bộ đếm dùng chung', '50 máy, mỗi máy tự đếm. Tổng có đúng không?', 'Đếm ở Redis bằng lệnh nguyên tử, có TTL.', 'rate-limiting', 3), link('gw|lb|svc', 'cache', 'Gateway hỏi bộ đếm', 'Ai đọc và tăng bộ đếm?', 'Nối gateway (hoặc API có middleware) với Redis.', 'rate-limiting', 2), need('svc', 'Service phía sau', 'Yêu cầu hợp lệ đi tiếp vào đâu?', 'Các service được bảo vệ.', 'microservices', 1), need('sql|nosql', 'Kho luật', 'Khách trả phí được 1.000 lượt. Luật đó nằm ở đâu?', 'Bảng luật trong database, gateway giữ bản cache.', 'database', 2), need('mon', 'Theo dõi lượt bị chặn', 'Chặn nhầm khách thật thì làm sao biết?', 'Đo tỉ lệ 429 theo khách và cảnh báo.', 'observability', 1), flow([['client'], ['gw', 'lb'], ['svc']], 'Người dùng → Gateway hoặc Load balancer → Service.')],
    waste: { blob: 'Bộ đếm bé xíu, không phải file.', search: 'Không có gì để tìm.' },
    sample: { n: [['a', 'client', 0, 1], ['b', 'gw', 1, 1, 'Gateway + limiter'], ['c', 'cache', 2, 0, 'Bộ đếm Redis'], ['d', 'svc', 2, 1, 'API'], ['e', 'sql', 1, 2, 'Luật'], ['f', 'mon', 2, 2, 'Tỉ lệ 429']], e: ['ab', 'bc', 'bd', 'be', 'bf'] },
    walk: ['Tới cửa: gateway lấy token của khách trong Redis bằng một lệnh nguyên tử.', 'Còn token: đi tiếp. Hết: trả 429 kèm Retry-After.', 'Luật: đổi trong database, gateway tự nạp lại sau ít giây.'],
    deep: [['Hai máy cùng đọc còn 1 token?', 'Đọc và trừ phải là một thao tác nguyên tử. Token bucket dùng script Lua, đếm theo cửa sổ thì INCR là đủ.'], ['Redis chậm hay chết?', 'Timeout vài mili giây rồi cho qua, kèm giới hạn thô tại từng máy và cảnh báo.'], ['Nhiều vùng trên thế giới thì đếm ở đâu?', 'Đếm riêng từng vùng với phần hạn mức chia sẵn, đồng bộ định kỳ. Chấp nhận lệch chút để giữ độ trễ thấp.']],
  },
];

// Bài mẫu → dữ liệu bảng trắng
/** tall: xoay dọc cho màn hình đứng, để chữ còn đọc được. */
export const sampleBoard = (p, tall) => ({ n: p.sample.n.map(([id, k, c, r, t]) => [id, k, tall ? r * 172 : c * 200, tall ? c * 112 : r * 118, t || KINDS[k].n]), e: p.sample.e.map(s => [s[0], s[1]]), p: [] });

const PASS = new Set(['lb', 'gw', 'dns']);
/** Chấm bảng vẽ theo rubric. Thuần: (đề, {n:[[id,kind,x,y,tên]], e:[[từ,tới]]}) → { score, items, warn }. */
export function grade(p, board) {
  const nodes = (board?.n || []).filter(n => n[1] !== 'note'), kind = new Map(nodes.map(n => [n[0], n[1]])), name = new Map(nodes.map(n => [n[0], n[4]]));
  const out = new Map(nodes.map(n => [n[0], []])), both = new Map(nodes.map(n => [n[0], []]));
  for (const [a, b] of board?.e || []) if (kind.has(a) && kind.has(b)) { out.get(a).push(b); both.get(a).push(b); both.get(b).push(a); }
  const of = ks => nodes.filter(n => ks.includes(n[1])).map(n => n[0]);
  const reach = (from, next, through) => { const seen = new Set(from), q = [...from], hit = new Set(); while (q.length) for (const y of next.get(q.pop())) { hit.add(y); if (!seen.has(y) && (!through || through.has(kind.get(y)))) { seen.add(y); q.push(y); } } return hit; };
  const test = r => {
    if (r.k) return of(r.k).length > 0 || !!r.alt && nodes.some(n => r.alt.test(n[4]));
    if (r.a) { const A = of(r.a), B = of(r.b), f = reach(A, out, PASS), g = reach(B, out, PASS); return B.some(id => f.has(id)) || A.some(id => g.has(id)); } // cùng treo dưới một load balancer không tính là nối nhau
    let cur = of(r.flow[0]);
    for (const g of r.flow.slice(1)) { const hit = reach(cur, out); cur = of(g).filter(id => hit.has(id)); }
    return cur.length > 0;
  };
  const items = p.rubric.map(r => ({ ...r, ok: test(r) })), all = items.reduce((s, r) => s + r.w, 0), got = items.reduce((s, r) => s + (r.ok ? r.w : 0), 0);
  const warn = [];
  for (const [a, b] of board?.e || []) { const x = kind.get(a), y = kind.get(b), o = x === 'client' ? y : y === 'client' ? x : null; if (['sql', 'nosql', 'cache', 'queue'].includes(o)) warn.push({ t: `Người dùng đang nối thẳng vào ${KINDS[o].n}. Ai kiểm tra quyền của họ?`, pts: 8 }); }
  for (const k in p.waste) if (p.waste[k] && of([k]).length) warn.push({ t: `${KINDS[k].n} có vẻ thừa: ${p.waste[k]}`, pts: 4 });
  for (const n of nodes) if (n[1] !== 'mon' && nodes.length > 1 && !both.get(n[0]).length) warn.push({ t: `Khối “${name.get(n[0])}” chưa nối với gì.`, pts: 3 });
  for (const id of of(['queue'])) if (both.get(id).length === 1) warn.push({ t: `Queue “${name.get(id)}” mới có một đầu. Cần cả bên bỏ vào lẫn bên lấy ra.`, pts: 4 });
  const minus = Math.min(20, warn.reduce((s, w) => s + w.pts, 0));
  return { score: Math.max(0, Math.round(100 * got / all) - (got ? minus : 0)), items, warn };
}
