// Gốc rễ: mười sự thật không cãi được. Mọi khái niệm trong app đều suy ra từ một hai điều ở đây.
export const FACTS = {
  tran: ['Máy nào cũng có trần', 'Một máy chỉ làm được chừng ấy việc mỗi giây, đắt mấy cũng vậy.'],
  hong: ['Cái gì rồi cũng hỏng', 'Máy chết, dây đứt, bản mới có lỗi, người bấm nhầm. Chỉ chưa biết lúc nào.'],
  nho: ['Nhanh thì đắt và chóng quên', 'RAM rất nhanh nhưng đắt, tắt máy là mất. Ổ đĩa chậm hơn, bù lại rẻ và giữ được lâu.'],
  xa: ['Đường xa thì lâu, mà khách không chờ', 'Tín hiệu không nhanh hơn ánh sáng. Chờ quá vài giây là người ta bỏ đi.'],
  lech: ['Bản sao luôn trễ một nhịp', 'Sửa bản này thì bản kia vẫn cũ, cho tới khi tin chạy tới nơi.'],
  im: ['Im lặng không nói lên điều gì', 'Không thấy trả lời: có thể chưa làm, đang làm, hoặc xong rồi mà tin về bị rớt.'],
  don: ['Khách tới dồn cục và hỏi trùng nhau', 'Lúc vắng, lúc ùa vào cùng một giây, và phần lớn hỏi cùng vài thứ.'],
  chen: ['Chung một chỗ thì giẫm chân nhau', 'Hai bên cùng đọc rồi cùng sửa một thứ thì bên sau đè lên bên trước.'],
  tim: ['Không có thứ tự thì phải lục hết', 'Muốn tìm nhanh thì lúc cất phải chịu khó xếp.'],
  tay: ['Đồ trong tay khách thì khách sửa được', 'Trang web, app, số lần bấm: khách muốn làm gì cũng được, kể cả phá.'],
};
// Mỗi khái niệm: đứng trên sự thật nào, và vì vậy phải làm gì.
export const ROOT = {
  'client-server': [['tay', 'xa'], 'Nên luật và sổ sách phải nằm ở một máy của mình. Khách chỉ gửi yêu cầu tới rồi nhận kết quả về.'],
  dns: [['hong'], 'Máy hỏng thì thay, thay máy là đổi số nhà, mà người thì chỉ nhớ nổi cái tên. Nên cần một cuốn danh bạ ở giữa: tên giữ nguyên, số đổi lúc nào cũng được.'],
  database: [['nho', 'hong'], 'Nên thứ gì không được mất thì đừng chỉ nhớ trong RAM, phải ghi xuống chỗ giữ được lâu.'],
  'vertical-scaling': [['tran'], 'Máy hết sức thì cách nhanh nhất là đổi máy khỏe hơn. Nhưng máy khỏe nhất cũng có trần, và vẫn chỉ là một máy.'],
  'horizontal-scaling': [['tran', 'hong'], 'Nên dùng nhiều máy giống nhau: mỗi máy gánh một phần, hỏng một máy thì còn máy khác.'],
  'load-balancer': [['tran', 'hong'], 'Có nhiều máy mà không ai chia thì một máy gánh hết, máy chết vẫn bị giao việc. Nên cần một người đứng trước: chia đều, và né máy hỏng.'],
  stateless: [['nho', 'hong'], 'Máy này không đọc được trí nhớ của máy kia, và máy nào cũng có thể tắt. Nên cất thông tin khách ở một chỗ chung, máy nào cũng tra được.'],
  autoscaling: [['don', 'tran'], 'Để dư máy cả ngày thì phí, để thiếu thì sập. Nên đo lượng khách rồi tự thêm bớt máy.'],
  indexing: [['tim'], 'Nên ghi sẵn một bảng xếp theo thứ tự. Tra bảng là biết đi thẳng tới đâu, khỏi lục từng dòng.'],
  caching: [['nho', 'don'], 'Chỗ nhanh thì ít, nhưng khách lại hay hỏi trùng nhau. Nên chỉ để vài thứ hay hỏi ở chỗ nhanh là đỡ được phần lớn chuyến đi xa.'],
  'cache-invalidation': [['lech', 'don'], 'Nên phải bỏ bản chép khi bản gốc đổi, hoặc cho nó hạn dùng. Và lúc nó vừa mất, đừng để cả đám cùng chạy vào hỏi.'],
  replication: [['tran', 'lech'], 'Nên chép ra nhiều bản cho mọi người chia nhau đọc, và chấp nhận bản chép tới trễ một nhịp.'],
  sharding: [['tran', 'tim'], 'Một máy không chứa nổi, ghi không kịp. Nên cắt dữ liệu ra nhiều máy, kèm một quy tắc để nhìn là biết thứ mình cần nằm ở máy nào.'],
  'sql-nosql': [['tim', 'tran'], 'Xếp ngăn nắp theo khuôn thì dễ hỏi chéo nhưng khó tách ra nhiều máy. Để rời từng tờ thì ngược lại. Nên chọn theo cách mình sẽ hỏi.'],
  'object-storage': [['nho', 'tran'], 'Chỗ trong database thì đắt, còn ảnh thì nặng và ít khi sửa. Nên để ảnh ở kho rẻ, database chỉ giữ tờ phiếu ghi chỗ để.'],
  cdn: [['xa', 'don'], 'Máy có nhanh mấy cũng không rút ngắn được đường. Mà nhiều người lại xem cùng một tấm ảnh. Nên giữ bản chép ở chỗ gần họ.'],
  'message-queue': [['don', 'xa'], 'Khách ùa vào cùng lúc mà không ai chịu đứng chờ việc nặng. Nên ghi việc lại, trả lời khách ngay, rồi làm dần theo sức mình.'],
  'pub-sub': [['chen', 'hong'], 'Nếu nơi báo tin phải tự gọi từng bên thì thêm bên nào cũng phải sửa nó, một bên hỏng là kẹt theo. Nên báo một lần ra chỗ chung, ai cần thì tự nghe.'],
  idempotency: [['im', 'xa'], 'Bấm xong không thấy gì thì khách sẽ bấm lại. Nên mỗi lần mua có một mã riêng: thấy mã quen thì trả lại kết quả cũ, không làm thêm lần nữa.'],
  'api-gateway': [['tay', 'chen'], 'Khách lạ thì phải kiểm, mà dịch vụ nào cũng tự kiểm thì mỗi nơi một kiểu. Nên đặt một cửa chung kiểm giùm rồi chỉ đường.'],
  'rate-limiting': [['tran', 'tay'], 'Máy có trần mà khách bấm bao nhiêu tùy thích. Nên mỗi người chỉ được một số lượt, hết thì chờ.'],
  timeout: [['im', 'tran'], 'Bên kia im thì không biết còn sống hay chết, mà chờ mãi là hết chỗ tiếp khách khác. Nên hẹn giờ: quá giờ thì cúp.'],
  retry: [['hong', 'don'], 'Nhiều lỗi chỉ thoáng qua, thử lại là được. Nhưng ai cũng thử lại cùng lúc thì thành một đợt ùa vào mới. Nên chờ lâu dần, và lệch nhau ra.'],
  'circuit-breaker': [['hong', 'tran'], 'Bên kia đã hỏng mà cứ gọi thì mình tốn sức chờ, họ càng khó gượng dậy. Nên lỗi nhiều thì ngừng gọi hẳn một lúc, rồi thử lại từng chút.'],
  transactions: [['hong', 'chen'], 'Máy có thể chết giữa hai bước, người khác có thể chen vào giữa. Nên gói các bước thành một: xong hết mới tính, dở dang thì coi như chưa làm.'],
  failover: [['hong', 'lech'], 'Máy chính sẽ có ngày chết, nên phải có máy ngồi sẵn để thay. Nhưng máy phụ chép theo cả lúc xóa nhầm, nên còn cần một bản lưu cất riêng.'],
  cap: [['hong', 'lech'], 'Dây nối đứt thì hai bên không hỏi nhau được. Nên chỉ còn hai đường: ngừng phục vụ cho khỏi sai, hoặc cứ trả lời và chấp nhận có thể sai.'],
  quorum: [['lech', 'hong'], 'Bản sao có cái mới, có cái cũ, có cái đang hỏng. Nên không cần hỏi hết, chỉ cần hỏi đủ nhiều để chắc chắn gặp một bản mới.'],
  'distributed-lock': [['chen', 'hong'], 'Nên phải cầm chìa khóa mới được sửa. Mà người cầm chìa cũng có thể chết, nên chìa phải tự về sau một lúc.'],
  saga: [['hong'], 'Mỗi dịch vụ giữ sổ riêng nên không gói chung một lần được, mà bước nào cũng có thể hỏng. Nên mỗi bước làm phải kèm sẵn một bước gỡ lại.'],
  microservices: [['chen', 'hong'], 'Cả trăm người sửa chung một chỗ thì vướng nhau, cháy một góc là cháy hết. Nên tách ra từng phần riêng. Cái giá là các phần phải gọi nhau qua mạng.'],
  search: [['tim'], 'Nên đọc trước một lần, ghi sẵn từng chữ nằm ở trang nào. Lúc có người hỏi thì chỉ việc tra.'],
  realtime: [['xa', 'tran'], 'Khách muốn biết tin ngay, nhưng cứ hỏi liên tục thì máy trả lời “chưa có” tới kiệt sức. Nên giữ sẵn một đường dây, có tin thì báo xuống.'],
  observability: [['hong', 'im'], 'Nên phải tự gắn đồng hồ, camera, sổ nhật ký, để tìm ra chỗ hỏng trước khi khách kêu.'],
  deployment: [['hong'], 'Bản mới nào cũng có thể có lỗi mà mình chưa thấy. Nên cho ít người dùng trước, và luôn giữ sẵn đường quay về.'],
  'multi-region': [['xa', 'hong'], 'Khách ở xa thì chậm, mà cả một nơi cũng có lúc mất điện. Nên chạy ở nhiều nơi. Cái giá là sổ ở các nơi luôn lệch nhau một nhịp.'],
};

// Từ khó hay lọt vào lời kể, và cách nói mà trẻ con hiểu.
const HARD = {
  'server, máy chủ': 'máy của tiệm, cái quầy', 'client': 'điện thoại của khách', 'request': 'tờ phiếu, lời nhờ', 'response': 'câu trả lời', 'database, cơ sở dữ liệu, postgres, mysql': 'cuốn sổ, cái tủ', 'cache, caching, redis, bộ nhớ đệm': 'chỗ để sẵn gần tay',
  'ram': 'trí nhớ, tắt điện là quên', 'cpu': 'sức làm việc', 'query': 'câu hỏi', 'index, indexing, b tree, chỉ mục': 'bảng mục lục', 'ttl': 'hạn dùng', 'api, endpoint': 'cái cửa để nhờ việc', 'load balancer, routing': 'người chỉ đường', 'replica, replication, replicate': 'bản chép', 'shard, sharding, partition': 'từng ngăn tủ',
  'queue, message queue': 'dây treo phiếu', 'message': 'tờ phiếu', 'worker, consumer': 'người làm việc', 'producer, publisher': 'người giao việc', 'subscriber': 'người nghe', 'timeout, deadline': 'chờ có hạn', 'retry, backoff, jitter': 'thử lại, chờ lâu dần', 'latency, độ trễ, round trip': 'phải chờ bao lâu', 'throughput, qps': 'mỗi giây làm được mấy việc',
  'ip, a record': 'số nhà', 'dns, resolver': 'danh bạ', 'cdn, edge': 'cửa hàng gần nhà', 'region': 'một nơi khác', 'deploy, staging, production': 'đưa bản mới ra', 'canary': 'cho ít người thử trước', 'rollback': 'trả về như cũ', 'transaction, acid': 'làm hết, hoặc coi như chưa', 'commit': 'ký chốt sổ', 'lock, single flight': 'chìa khóa', 'atomic, atomicity, race condition': 'không ai chen vào giữa được',
  'node, cluster, instance': 'từng cái máy', 'service, microservice': 'một quầy riêng', 'monolith': 'một bếp nấu mọi món', 'token, quota': 'số thẻ được phát', 'session, cookie, stateless, sticky session': 'sổ ghi khách là ai', 'log, logs, wal, write ahead log': 'nhật ký', 'metric, metrics': 'đồng hồ đo', 'trace, traces': 'camera theo từng chặng',
  'backup, point in time recovery': 'bản chép cất riêng', 'websocket, connection': 'đường dây luôn mở', 'hash, consistent hashing, key': 'mã để biết nằm ngăn nào', 'scale, scaling, vertical scaling': 'thêm sức làm', 'gateway': 'cửa chung', 'event': 'một tin báo', 'failover': 'người khác lên thay', 'quorum, w r': 'hỏi đủ đa số', 'consistency': 'nơi nào cũng nói giống nhau', 'availability': 'lúc nào cũng trả lời', 'breaker, fail fast': 'cầu dao', 'idempotency, idempotent': 'làm hai lần vẫn như một', 'authentication, authorization': 'xem thẻ, xem được vào đâu', 'bottleneck, shared resource': 'chỗ mọi người phải chờ nhau', 'persist, durability': 'ghi lại để không mất', 'blob, iops': 'đồ to, nặng', 'schemaless, join, nosql, sql': 'sổ kẻ ô hay thùng giấy', 'http': 'cách hai máy nói chuyện', 'over provisioning, utilization': 'thuê dư người', 'decouple': 'không phải chờ nhau', 'o log n, full scan': 'phải xem bao nhiêu thứ', 'rpo': 'mất bao nhiêu phần cuối', 'overhead': 'việc phát sinh thêm', 'single point of failure': 'hỏng một chỗ là chết hết', 'blast radius': 'bao nhiêu người bị ảnh hưởng', 'eviction, lru, hit rate': 'bỏ món nào để lấy chỗ', 'observability': 'nhìn thấy bên trong', 'cap theorem': 'đứt dây thì chọn một',
};
const WORDS = Object.entries(HARD).flatMap(([ws, easy]) => ws.split(', ').map(w => [w, easy]));
const flat = t => ` ${t.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
/** Những từ khó có trong lời kể: [[từ, cách nói dễ]], mỗi nghĩa một lần, theo thứ tự xuất hiện. */
export function hard(text) {
  const t = flat(text), seen = new Set();
  return WORDS.map(([w, e]) => [w, e, t.indexOf(` ${w} `)]).filter(x => x[2] >= 0).sort((a, b) => a[2] - b[2]).filter(([, e]) => !seen.has(e) && seen.add(e)).map(([w, e]) => [w, e]);
}
export const words = t => t.trim() ? t.trim().split(/\s+/).length : 0;
