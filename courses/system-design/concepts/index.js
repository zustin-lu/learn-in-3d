// Mục lục 36 khái niệm, theo 8 chương của hành trình. Nội dung chi tiết + mô hình nằm ở ./<id>.js (tải khi cần).
export const CHAPTERS = [
  { n: 1, name: 'Mở tiệm', users: '10 khách' },
  { n: 2, name: 'Đông khách', users: '10 nghìn' },
  { n: 3, name: 'Database kêu cứu', users: '100 nghìn' },
  { n: 4, name: 'Ảnh nặng, khách xa', users: '500 nghìn' },
  { n: 5, name: 'Việc nặng xếp hàng', users: '1 triệu' },
  { n: 6, name: 'Phòng thủ', users: '3 triệu' },
  { n: 7, name: 'Không mất một xu', users: '10 triệu' },
  { n: 8, name: 'Quy mô khổng lồ', users: '100 triệu' },
];
const c = (ch, id, vi, en, gist) => ({ ch, id, vi, en, gist });
export const CONCEPTS = [
  c(1, 'client-server', 'Khách và máy chủ', 'Client và server', 'Trình duyệt gửi yêu cầu, máy chủ xử lý rồi trả kết quả.'),
  c(1, 'dns', 'Danh bạ internet', 'DNS', 'Đổi tên miền dễ nhớ thành địa chỉ IP của máy chủ.'),
  c(1, 'database', 'Cơ sở dữ liệu', 'Database', 'Nơi cất dữ liệu lâu dài, máy chủ tắt vẫn còn.'),
  c(2, 'vertical-scaling', 'Nâng cấp máy', 'Vertical scaling', 'Thay máy hiện tại bằng máy mạnh hơn. Nhanh, nhưng có trần.'),
  c(2, 'horizontal-scaling', 'Thêm máy', 'Horizontal scaling', 'Thêm nhiều máy giống nhau để cùng chia việc.'),
  c(2, 'load-balancer', 'Bộ chia tải', 'Load balancer', 'Đứng trước các máy chủ, chia đều yêu cầu và tránh máy hỏng.'),
  c(2, 'stateless', 'Máy chủ không nhớ', 'Stateless & session', 'Phiên đăng nhập cất ở kho chung, nên máy nào phục vụ cũng được.'),
  c(2, 'autoscaling', 'Tự co giãn', 'Autoscaling', 'Đông khách tự thêm máy, vắng khách tự bớt máy.'),
  c(3, 'indexing', 'Đánh chỉ mục', 'Database index', 'Mục lục giúp database nhảy thẳng tới dòng cần tìm.'),
  c(3, 'caching', 'Bộ nhớ đệm', 'Caching với Redis', 'Để thứ hay hỏi ở chỗ gần và nhanh, đỡ phải hỏi database.'),
  c(3, 'cache-invalidation', 'Cache cũ và cache sập', 'Invalidation & stampede', 'Khó nhất của cache: lúc nào vứt bản cũ, và khi hết hạn đừng ùa vào database.'),
  c(3, 'replication', 'Bản sao để đọc', 'Read replica', 'Một bản chính để ghi, nhiều bản sao để đọc.'),
  c(3, 'sharding', 'Chia nhỏ dữ liệu', 'Sharding & consistent hashing', 'Cắt dữ liệu ra nhiều database, mỗi cái giữ một phần.'),
  c(3, 'sql-nosql', 'SQL hay NoSQL', 'SQL vs NoSQL', 'Bảng chặt chẽ có quan hệ, hay tài liệu linh hoạt dễ nhân rộng.'),
  c(4, 'object-storage', 'Kho file', 'Object storage', 'Ảnh, video để ở kho riêng rẻ và gần như vô hạn, database chỉ giữ đường dẫn.'),
  c(4, 'cdn', 'Kho gần nhà khách', 'CDN', 'Chép file tĩnh ra nhiều nơi trên thế giới, khách lấy ở điểm gần nhất.'),
  c(5, 'message-queue', 'Hàng đợi', 'Message queue', 'Nhận việc trước, trả lời khách ngay, làm việc nặng sau.'),
  c(5, 'pub-sub', 'Phát tin một lần', 'Pub/Sub', 'Báo một sự kiện, ai đăng ký thì tự nhận.'),
  c(5, 'idempotency', 'Bấm 10 lần như 1', 'Idempotency', 'Gửi lại cùng một yêu cầu không làm kết quả thay đổi.'),
  c(6, 'api-gateway', 'Cổng vào duy nhất', 'API gateway', 'Một cửa kiểm tra thẻ, đếm lượt và chỉ đường tới đúng dịch vụ.'),
  c(6, 'rate-limiting', 'Giới hạn lượt gọi', 'Rate limiting', 'Mỗi khách chỉ được gọi vài lần mỗi giây, quá thì chặn.'),
  c(6, 'timeout', 'Chờ có hạn', 'Timeout', 'Quá lâu không trả lời thì bỏ, đừng để cả hệ thống kẹt theo.'),
  c(6, 'retry', 'Thử lại khôn ngoan', 'Retry, backoff & jitter', 'Lỗi tạm thời thì thử lại, chờ lâu dần và lệch nhịp nhau.'),
  c(6, 'circuit-breaker', 'Cầu dao tự ngắt', 'Circuit breaker', 'Dịch vụ kia hỏng thì ngắt luôn, lát sau thử lại.'),
  c(7, 'transactions', 'Được cả hoặc không', 'Transaction & ACID', 'Nhiều bước gói thành một: xong hết, hoặc coi như chưa làm.'),
  c(7, 'failover', 'Máy dự phòng và bản lưu', 'Failover & backup', 'Máy chính chết thì máy phụ lên thay, và luôn có bản lưu.'),
  c(7, 'cap', 'Đứt mạng thì chọn gì', 'CAP theorem', 'Mạng đứt: chọn trả đúng dữ liệu, hay chọn luôn trả lời.'),
  c(7, 'quorum', 'Đa số thắng', 'Quorum & consistency', 'Đọc và ghi đủ số bản để luôn gặp bản mới nhất.'),
  c(7, 'distributed-lock', 'Chìa khóa chung', 'Distributed lock', 'Nhiều máy cùng muốn sửa một thứ: ai cầm khóa thì được làm.'),
  c(7, 'saga', 'Chuỗi có đường lùi', 'Saga', 'Mỗi dịch vụ làm một bước, hỏng thì chạy các bước hoàn tác.'),
  c(8, 'microservices', 'Tách dịch vụ', 'Microservices', 'Chia ứng dụng lớn thành nhiều dịch vụ nhỏ, mỗi nhóm lo một cái.'),
  c(8, 'search', 'Máy tìm kiếm', 'Inverted index', 'Ghi sẵn từ nào nằm ở đâu, gõ là ra ngay.'),
  c(8, 'realtime', 'Đẩy tin tức thì', 'WebSocket, SSE & polling', 'Giữ đường dây mở để máy chủ chủ động báo tin.'),
  c(8, 'observability', 'Nhìn thấu hệ thống', 'Logs, metrics & traces', 'Đo và ghi lại mọi thứ để biết hỏng ở đâu, vì sao.'),
  c(8, 'deployment', 'Ra bản mới êm', 'Blue-green & canary', 'Cho ít khách dùng bản mới trước, lỗi thì quay về ngay.'),
  c(8, 'multi-region', 'Nhiều vùng', 'Multi-region', 'Chạy hệ thống ở nhiều nơi: gần khách và chịu được mất cả một vùng.'),
];
// Từ hay gõ nhưng không có trong tên
export const ALSO = { indexing: 'b-tree full scan cham', caching: 'redis memcached ttl', 'cache-invalidation': 'ttl stampede thundering herd', 'load-balancer': 'nginx round robin can bang tai', 'message-queue': 'kafka rabbitmq sqs async', 'pub-sub': 'kafka event su kien', 'object-storage': 's3 anh video file', idempotency: 'trung lap thanh toan hai lan key', 'rate-limiting': 'token bucket 429 gioi han', 'circuit-breaker': 'cau dao ngat', retry: 'backoff jitter thu lai', failover: 'backup du phong mat du lieu', cap: 'nhat quan san sang partition', quorum: 'nhat quan w r n consistency', saga: 'giao dich phan tan bu tru', 'distributed-lock': 'khoa redlock', transactions: 'acid giao dich', realtime: 'websocket sse long polling', observability: 'log metric trace giam sat', deployment: 'canary blue green rollback', stateless: 'session sticky', 'sql-nosql': 'mongodb postgres mysql cassandra', sharding: 'partition consistent hashing', replication: 'read replica lag', search: 'elasticsearch inverted index tim kiem', cdn: 'cloudflare edge cache', autoscaling: 'kubernetes hpa', dns: 'ten mien ip route53', timeout: 'treo cho deadline', microservices: 'monolith tach dich vu', 'multi-region': 'geo da vung', 'api-gateway': 'cong auth routing' };
export const byId = Object.fromEntries(CONCEPTS.map((x, i) => [x.id, Object.assign(x, { i })]));
const loaded = {};
export const load = id => (loaded[id] ||= import(`./${id}.js`).then(m => ({ ...byId[id], ...m.default }), e => { delete loaded[id]; throw e; }));
