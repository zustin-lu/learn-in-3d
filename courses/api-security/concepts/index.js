// Mục lục 38 khái niệm, theo 8 chương của hành trình. Nội dung chi tiết + mô hình nằm ở ./<id>.js (tải khi cần).
export const CHAPTERS = [
  { n: 1, name: 'Mở quầy nhận phiếu', users: 'Một app, 50 khách' },
  { n: 2, name: 'Khách đông, mạng chập chờn', users: '10 nghìn khách' },
  { n: 3, name: 'Đừng làm gãy người khác', users: 'Đối tác đầu tiên' },
  { n: 4, name: 'Mỗi nơi hỏi một kiểu', users: '12 dịch vụ' },
  { n: 5, name: 'Bạn là ai?', users: 'Ai cũng có tài khoản' },
  { n: 6, name: 'Bạn được mở tủ nào?', users: 'Công ty thuê cả tầng' },
  { n: 7, name: 'Những trò lừa', users: 'Kẻ xấu để ý tới' },
  { n: 8, name: 'Giữ nhà lâu dài', users: '1 triệu khách' },
];
const c = (ch, id, vi, en, gist) => ({ ch, id, vi, en, gist });
export const CONCEPTS = [
  c(1, 'request-response', 'Gửi phiếu, nhận trả lời', 'HTTP request & response', 'App gửi một tờ phiếu tới máy chủ, máy chủ làm rồi gửi lại một câu trả lời.'),
  c(1, 'tls', 'Phong bì dán kín', 'HTTPS & TLS', 'Dữ liệu đi đường được mã hóa, và app biết chắc mình đang nói với đúng máy chủ.'),
  c(1, 'rest', 'Gọi tên theo đồ vật', 'REST & resources', 'Mỗi đồ vật có một địa chỉ, và vài hành động quen thuộc dùng cho mọi đồ vật.'),
  c(1, 'status-errors', 'Trả lời cho rõ', 'Status codes & error format', 'Mã số báo kết quả, kèm lời giải thích để app biết phải làm gì tiếp.'),
  c(1, 'validation', 'Soát phiếu ở cửa', 'Input validation', 'Phiếu thiếu, sai kiểu hay thừa ô lạ thì trả lại ngay, đừng để vào kho.'),
  c(2, 'pagination', 'Lật từng trang', 'Cursor pagination', 'Danh sách dài thì trả từng trang, kèm dấu để biết trang sau bắt đầu từ đâu.'),
  c(2, 'filtering', 'Hỏi đúng thứ cần', 'Filtering, sorting & fields', 'Cho phép lọc, sắp xếp và chọn cột, nhưng chỉ trong danh sách mình cho sẵn.'),
  c(2, 'idempotency', 'Gửi mười lần như một', 'Idempotency key', 'Gửi lại cùng một phiếu thì không làm lại, chỉ trả kết quả cũ.'),
  c(2, 'etag', 'Hai người sửa một tờ', 'ETag & optimistic locking', 'Ai sửa trên bản cũ thì bị từ chối, để không ai đè mất của ai.'),
  c(2, 'rate-limiting', 'Mỗi người mấy lượt', 'Rate limiting', 'Mỗi khách có số lượt gọi nhất định, hết thì chờ một lát.'),
  c(3, 'contract', 'Bản giao kèo', 'OpenAPI & contract testing', 'Viết rõ API nhận gì, trả gì, rồi cho máy tự soát xem có ai làm sai.'),
  c(3, 'versioning', 'Đổi mà không gãy', 'Versioning & compatibility', 'Thêm ô không bắt buộc thì thoải mái. Đổi hay xóa thì phải có bản mới và báo trước.'),
  c(3, 'async-jobs', 'Việc lâu, phát phiếu hẹn', '202 Accepted & async jobs', 'Việc mất vài phút thì nhận trước, đưa phiếu hẹn, làm xong báo sau.'),
  c(3, 'webhook', 'Có tin thì gọi bạn', 'Webhooks & signatures', 'Máy chủ tự gọi sang đối tác khi có chuyện mới, kèm chữ ký để họ tin.'),
  c(4, 'graphql', 'Khách tự chọn món', 'GraphQL', 'App viết đúng những ô mình cần, một chuyến lấy đủ, không thừa.'),
  c(4, 'n-plus-one', 'Gom lại đi một chuyến', 'N+1 & DataLoader', 'Đừng hỏi kho từng món một. Gom cả danh sách rồi hỏi một lần.'),
  c(4, 'grpc', 'Đường dây nội bộ', 'gRPC & Protocol Buffers', 'Các dịch vụ trong nhà nói với nhau bằng tin gọn, theo khuôn định sẵn.'),
  c(4, 'api-gateway', 'Một cổng cho tất cả', 'API gateway & BFF', 'Một cửa vào duy nhất: kiểm vé, đếm lượt, chỉ đường tới đúng dịch vụ.'),
  c(5, 'password-hashing', 'Không cất mật khẩu thật', 'Password hashing', 'Chỉ cất dấu vân tay của mật khẩu. Lộ kho thì kẻ gian vẫn phải đoán từng cái.'),
  c(5, 'session-cookie', 'Vòng tay ra vào', 'Session & cookie', 'Đăng nhập xong thì phát một mã ngẫu nhiên, máy chủ tra mã đó để biết bạn là ai.'),
  c(5, 'jwt', 'Vé có dấu niêm phong', 'JWT', 'Vé tự ghi bạn là ai, có chữ ký nên sửa là lộ. Ai nhặt được cũng đọc được.'),
  c(5, 'refresh-token', 'Vé ngắn, phiếu đổi vé', 'Refresh token rotation', 'Vé dùng vài phút là hết. Phiếu đổi vé dùng một lần, dùng lại là báo động.'),
  c(5, 'mfa-passkey', 'Mật khẩu lộ vẫn chưa vào được', 'MFA & passkeys', 'Cần thêm thứ bạn đang cầm. Passkey thì trang giả cũng không lừa được.'),
  c(6, 'oauth', 'Giấy ủy quyền', 'OAuth 2.0 & PKCE', 'Cho app khác làm giúp một việc mà không phải đưa mật khẩu.'),
  c(6, 'oidc', 'Nhờ nơi khác xác nhận', 'OpenID Connect & SSO', 'Google hay công ty bạn xác nhận “đúng người này”, mình khỏi giữ mật khẩu.'),
  c(6, 'roles', 'Vai nào làm việc nấy', 'RBAC & ABAC', 'Gán quyền cho vai, gán vai cho người. Không nói gì thì là không được.'),
  c(6, 'object-access', 'Đúng người, đúng tủ', 'Object-level authorization', 'Đăng nhập rồi chưa đủ. Mỗi lần mở tủ phải hỏi: tủ này có phải của bạn không?'),
  c(6, 'tenant-isolation', 'Nhà ai nấy ở', 'Multi-tenant isolation', 'Nhiều công ty dùng chung một hệ thống mà không ai thấy đồ của ai.'),
  c(7, 'cors', 'Trang lạ hỏi ké', 'CORS & same-origin policy', 'Trình duyệt không cho trang lạ đọc trả lời, trừ khi máy chủ bảo trang đó là quen.'),
  c(7, 'csrf', 'Mượn tay bạn mà bấm', 'CSRF & SameSite', 'Trang lạ khiến trình duyệt của bạn tự gửi lệnh kèm cookie. Cần dấu hiệu là chính bạn bấm.'),
  c(7, 'xss', 'Chữ biến thành lệnh', 'XSS & CSP', 'Chữ của người khác mà trang web chạy như mã. Mặc định là hiện nó ra như chữ.'),
  c(7, 'sql-injection', 'Câu hỏi bị chen lời', 'SQL injection', 'Ghép chữ của khách vào câu lệnh thì khách sửa được lệnh. Tách riêng lệnh và dữ liệu.'),
  c(7, 'ssrf', 'Nhờ máy chủ đi hộ', 'SSRF', 'Máy chủ mở hộ đường dẫn khách đưa, và bị dắt vào cửa nội bộ. Chỉ cho đi chỗ quen.'),
  c(8, 'secrets', 'Chìa khóa để ở đâu', 'Secrets management', 'Mật khẩu của hệ thống nằm trong két, có hạn dùng, không nằm trong mã nguồn.'),
  c(8, 'encryption-at-rest', 'Khóa cả trong kho', 'Encryption at rest & KMS', 'Dữ liệu nằm im cũng mã hóa. Chìa để riêng một chỗ, xa ổ đĩa.'),
  c(8, 'audit-log', 'Sổ ghi không tẩy được', 'Audit log', 'Ai làm gì, với cái gì, lúc nào. Ghi thêm được, không sửa được.'),
  c(8, 'zero-trust', 'Trong nhà cũng phải soát', 'Zero trust & mTLS', 'Đứng trong mạng nội bộ không có nghĩa là được tin. Lần gọi nào cũng kiểm.'),
  c(8, 'threat-model', 'Nghĩ trước như kẻ trộm', 'Threat modeling & STRIDE', 'Vẽ hệ thống ra, đi từng mũi tên và hỏi: chỗ này có thể hỏng kiểu gì?'),
];
// Từ hay gõ nhưng không có trong tên
export const ALSO = { 'request-response': 'http get post header body', tls: 'https ssl chung chi certificate nghe trom wifi', rest: 'url crud get post put patch delete duong dan', 'status-errors': '200 201 400 401 403 404 409 422 429 500 ma loi problem json', validation: 'schema dto kiem tra du lieu mass assignment', pagination: 'phan trang offset cursor limit', filtering: 'loc sap xep sort search query', idempotency: 'trung lap thanh toan tru tien hai lan key retry', etag: 'if-match 412 ghi de lost update version', 'rate-limiting': 'token bucket 429 gioi han retry-after', contract: 'openapi swagger tai lieu docs contract test', versioning: 'v1 v2 breaking change sunset deprecation tuong thich', 'async-jobs': '202 queue polling viec nang xuat bao cao', webhook: 'hmac callback chu ky doi tac su kien', graphql: 'query schema overfetching resolver', 'n-plus-one': 'dataloader join cham n+1', grpc: 'protobuf http2 stream noi bo', 'api-gateway': 'bff cong routing', 'password-hashing': 'bcrypt argon2 salt mat khau lo', 'session-cookie': 'httponly secure samesite dang nhap phien', jwt: 'token bearer chu ky claim', 'refresh-token': 'access token rotation het han dang xuat', 'mfa-passkey': '2fa otp totp webauthn phishing sms', oauth: 'pkce scope uy quyen authorization code', oidc: 'sso google login id token saml', roles: 'rbac abac phan quyen permission admin', 'object-access': 'idor bola 403 404 xem trom doi id', 'tenant-isolation': 'saas rls row level security cong ty', cors: 'origin preflight options access-control', csrf: 'samesite token form cookie', xss: 'csp script escape html', 'sql-injection': 'sqli prepared statement parameterized orm', ssrf: 'metadata url noi bo egress', secrets: 'vault env api key rotate git', 'encryption-at-rest': 'kms aes envelope ma hoa', 'audit-log': 'nhat ky log truy vet', 'zero-trust': 'mtls spiffe noi bo service', 'threat-model': 'stride rui ro ke xau' };
export const byId = Object.fromEntries(CONCEPTS.map((x, i) => [x.id, Object.assign(x, { i })]));
const loaded = {};
export const load = id => (loaded[id] ||= import(`./${id}.js`).then(m => ({ ...byId[id], ...m.default }), e => { delete loaded[id]; throw e; }));
