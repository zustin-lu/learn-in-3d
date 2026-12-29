// Mục lục 36 khái niệm, theo 8 chương của hành trình. Nội dung chi tiết + mô hình nằm ở ./<id>.js (tải khi cần).
export const CHAPTERS = [
  { n: 1, name: 'Một mình làm hết', users: '1 người' },
  { n: 2, name: 'Ba người sửa chung', users: '3 người' },
  { n: 3, name: 'Dây chuyền rùa bò', users: '8 người' },
  { n: 4, name: 'Một hộp cho mọi nơi', users: '15 người' },
  { n: 5, name: 'Ra bản không run tay', users: '30 người' },
  { n: 6, name: 'Cho vài khách thử trước', users: '60 người' },
  { n: 7, name: 'Kẻ gian rình cửa sau', users: '100 người' },
  { n: 8, name: 'Trăm đội cùng ra bản', users: '300 người' },
];
const c = (ch, id, vi, en, gist) => ({ ch, id, vi, en, gist });
export const CONCEPTS = [
  c(1, 'manual-deploy', 'Chép tay lên server', 'Manual deploy', 'Đưa code tới nơi khách dùng bằng tay. Nhanh lúc đầu, quên một bước là hỏng.'),
  c(1, 'version-control', 'Quản lý phiên bản', 'Version control (Git)', 'Lưu mọi lần sửa: ai sửa, sửa gì, lúc nào. Quay lại bản cũ được.'),
  c(1, 'deploy-script', 'Script deploy', 'Deploy script', 'Viết mọi bước ra bản thành một lệnh, lần nào chạy cũng như nhau.'),
  c(2, 'branching', 'Nhánh code', 'Branching & merge', 'Mỗi người sửa trên một bản riêng, xong thì gộp lại.'),
  c(2, 'build', 'Tự đóng gói', 'Automated build', 'Biến code thành bản chạy được, từ đầu, trên một máy sạch.'),
  c(2, 'automated-test', 'Test tự động', 'Automated tests', 'Máy tự thử app sau mỗi lần sửa, báo ngay chỗ hỏng.'),
  c(2, 'continuous-integration', 'Tích hợp liên tục', 'Continuous integration (CI)', 'Gộp code mỗi ngày, lần đẩy nào cũng tự build và test.'),
  c(2, 'pull-request', 'Xem trước rồi mới gộp', 'Pull request & checks', 'CI xanh và có người đọc rồi thì code mới được vào nhánh chính.'),
  c(3, 'pipeline-as-code', 'Dây chuyền viết thành file', 'Pipeline as code', 'Các bước CI nằm trong một file, cất chung và duyệt chung với code.'),
  c(3, 'test-pyramid', 'Tháp test', 'Test pyramid', 'Nhiều test nhỏ và nhanh ở đáy, ít test lớn và chậm ở đỉnh.'),
  c(3, 'parallel-jobs', 'Chạy song song', 'Parallel jobs', 'Việc không phụ thuộc nhau thì làm cùng lúc.'),
  c(3, 'build-cache', 'Cache cho CI', 'Build cache', 'Giữ lại thứ ít đổi, như thư viện đã tải, để lượt sau khỏi làm lại.'),
  c(3, 'flaky-test', 'Test chập chờn', 'Flaky test', 'Cùng một code mà lúc xanh lúc đỏ, làm cả đội hết tin CI.'),
  c(3, 'runner', 'Máy chạy CI', 'Runner', 'Cái máy làm việc cho dây chuyền. Thiếu máy thì việc xếp hàng.'),
  c(4, 'artifact', 'Đóng hộp một lần', 'Artifact & registry', 'Build một lần, dán số phiên bản, cất vào kho. Nơi nào cũng dùng đúng hộp đó.'),
  c(4, 'container', 'Hộp đủ đồ nghề', 'Container', 'Gói app cùng mọi thứ nó cần, nên máy nào chạy cũng giống nhau.'),
  c(4, 'staging', 'Tiệm thử', 'Environments & staging', 'Một bản sao giống thật để thử trước khi khách thấy.'),
  c(4, 'secrets', 'Giữ kín mật khẩu', 'Secrets management', 'Mật khẩu và khóa nằm trong két, không nằm trong code.'),
  c(4, 'iac', 'Hạ tầng viết thành file', 'Infrastructure as code', 'Server, mạng, database mô tả trong file, dựng lại y hệt lúc nào cũng được.'),
  c(5, 'continuous-delivery', 'Lúc nào cũng sẵn sàng', 'Continuous delivery', 'Code trên nhánh chính luôn ra bản được, chỉ chờ người bấm nút.'),
  c(5, 'approval', 'Người gác cửa', 'Approvals', 'Bước vào production phải có đúng người đồng ý, và có ghi lại.'),
  c(5, 'continuous-deployment', 'Tự ra bản', 'Continuous deployment', 'Qua hết kiểm tra là tự tới tay khách, không ai bấm nút.'),
  c(5, 'rollback', 'Quay về bản cũ', 'Rollback', 'Bản mới hỏng thì đưa bản cũ ra lại trước, tìm lỗi sau.'),
  c(5, 'db-migration', 'Đổi cấu trúc database', 'Database migration', 'Thêm cái mới trước, chuyển dần, xóa cái cũ sau cùng.'),
  c(6, 'rolling-update', 'Thay dần từng máy', 'Rolling update', 'Đổi từng máy một, máy mới khỏe rồi mới đổi máy kế.'),
  c(6, 'blue-green', 'Hai dàn máy', 'Blue-green deployment', 'Dựng sẵn dàn mới bên cạnh, gạt một cái là khách chuyển sang.'),
  c(6, 'canary', 'Mời ít khách thử', 'Canary release', 'Cho một phần nhỏ khách dùng bản mới, ổn thì mới mở rộng.'),
  c(6, 'feature-flag', 'Công tắc tính năng', 'Feature flag', 'Code lên trước nhưng tắt, muốn mở cho ai thì bật cho người đó.'),
  c(6, 'monitoring', 'Canh sau khi ra bản', 'Post-deploy monitoring', 'So số liệu trước và sau khi ra bản, xấu đi thì tự lùi.'),
  c(7, 'dependency-scan', 'Soát hàng mua ngoài', 'Dependency scanning', 'Kiểm thư viện bên ngoài: có lỗ hổng, có bị cài mã độc không.'),
  c(7, 'least-privilege', 'Chìa tạm, đúng một cửa', 'Least privilege & OIDC', 'Dây chuyền chỉ có quyền vừa đủ, bằng chìa dùng xong là hết hạn.'),
  c(7, 'signing', 'Tem niêm phong', 'Signing & provenance', 'Ký tên và ghi lai lịch cho từng bản build, bị tráo là biết ngay.'),
  c(8, 'trunk-based', 'Nhánh sống ngắn', 'Trunk-based development', 'Chia việc thật nhỏ, gộp vào nhánh chính mỗi ngày.'),
  c(8, 'merge-queue', 'Xếp hàng để gộp', 'Merge queue', 'Thử từng thay đổi cùng với những cái đứng trước nó, rồi mới gộp.'),
  c(8, 'gitops', 'Git là bản gốc', 'GitOps', 'Robot giữ cho hệ thống thật luôn khớp với những gì ghi trong Git.'),
  c(8, 'dora', 'Đo dây chuyền', 'DORA metrics', 'Đo xem ra bản nhanh tới đâu và hỏng bao nhiêu, để biết nên sửa chỗ nào.'),
];
// Từ hay gõ nhưng không có trong tên
export const ALSO = { 'manual-deploy': 'ftp chep tay upload', 'version-control': 'git commit github gitlab lich su', 'deploy-script': 'bash makefile lenh', branching: 'nhanh merge conflict xung dot gitflow', build: 'compile dong goi lockfile npm ci', 'automated-test': 'unit test kiem thu', 'continuous-integration': 'ci jenkins github actions gitlab', 'pull-request': 'pr merge request code review duyet', 'pipeline-as-code': 'yaml workflow jenkinsfile', 'test-pyramid': 'unit integration e2e', 'parallel-jobs': 'matrix shard song song cham', 'build-cache': 'npm docker layer cham', 'flaky-test': 'retry luc do luc xanh cach ly quarantine', runner: 'agent may chay self hosted hang cho', artifact: 'registry tag semver latest digest kho', container: 'docker image dockerfile kubernetes', staging: 'moi truong dev prod uat', secrets: 'mat khau token api key vault lo', iac: 'terraform pulumi ansible drift ha tang', 'continuous-delivery': 'cd nut ra ban release', approval: 'duyet phe duyet cab', 'continuous-deployment': 'cd tu dong', rollback: 'lui quay lai revert su co', 'db-migration': 'expand contract schema cot database', 'rolling-update': 'kubernetes health check downtime', 'blue-green': 'load balancer gat chuyen', canary: '5% tang dan', 'feature-flag': 'toggle cong tac launchdarkly dark launch', monitoring: 'giam sat alert slo canh bao', 'dependency-scan': 'dependabot renovate cve log4j lo hong thu vien', 'least-privilege': 'oidc iam token quyen tj-actions', signing: 'sigstore cosign slsa sbom chu ky', 'trunk-based': 'main nhanh ngan', 'merge-queue': 'hang cho gop bors', gitops: 'argo cd flux reconcile drift', dora: 'lead time mttr deployment frequency so do' };
export const byId = Object.fromEntries(CONCEPTS.map((x, i) => [x.id, Object.assign(x, { i })]));
const loaded = {};
export const load = id => (loaded[id] ||= import(`./${id}.js`).then(m => ({ ...byId[id], ...m.default }), e => { delete loaded[id]; throw e; }));
