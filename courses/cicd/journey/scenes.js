// Cảnh 3D cho từng sự cố trong ca trực đêm: mô hình phải kể đúng chuyện mà đề đang hỏi.
const BLUE = '#6d93b8', BAD = '#d9705a', BOX = '#cfa172', OK = '#4fa583';
const N = (k, x, z, o) => ({ k, x, z, ...o }), V = (nodes, links) => ({ only: [], nodes, links });
const L = (a, b, rate = 2, o) => [a, b, { rate, oneway: true, ...o }], J = (a, b) => L(a, b, 7, { jam: true }), S = (a, b, rate = 1) => L(a, b, rate, { slow: true });
const hot = (name, load) => ({ name, st: 'hot', ...(load && { load }) }), dead = name => ({ name, st: 'dead' }), good = name => ({ name, st: 'good' }), U = (n, name, x, z) => N('users', x, z, { n, ...(name && { name }) }), P = (n, name, x, z, o) => N('dev', x, z, { n, name, ...o });
export const SCENES = {
  boss2: [
    V({ d: P(1, 'Bình: test xanh', -5, 0, { st: 'good' }), b: N('script', -1, 0), s: N('server', 3, 0, hot('Thiếu thư viện')), u: U(4, '', 7, 0) }, [L('d', 'b', 1.5), L('b', 's', 1.5), ['u', 's', { rate: 3, jam: true }]]),
    V({ a: N('branch', -4, -3.6, hot('Nhánh An: 2 tuần')), b: N('branch', -4, 0, hot('Nhánh Bình: 2 tuần')), c: N('branch', -4, 3.6, hot('Nhánh của bạn: 2 tuần')), r: N('repo', 1, 0, hot('Ngày gộp')), t: N('test', 5, 0, hot('Đỏ, tại ai?')) }, [J('a', 'r'), J('b', 'r'), J('c', 'r'), L('r', 't', 2)]),
    V({ d: P(1, 'Đẩy thẳng', -5, -2.4), r: N('repo', -.6, 0, hot('Nhánh chính: đỏ')), c: N('ci', 3.4, 0, hot('CI: đã báo đỏ')), g: P(6, 'Cả nhóm ngồi chờ', -5, 2.4) }, [L('d', 'r', 4, { color: BAD }), L('r', 'c', 2), S('r', 'g')]),
  ],
  boss3: [
    V({ d: P(6, '“Chạy lại đi”', -5.4, 0), c: N('ci', -1.2, 0), t: N('test', 3, 0, hot('Đăng nhập: 9 xanh, 1 đỏ')) }, [L('d', 'c', 3), L('c', 't', 3)]),
    V({ c: N('ci', -4, 0), b: N('build', 0, 0, hot('Tải lại y như hôm qua')), l: N('lib', 0, -4.2, { name: 'Kho thư viện' }), t: N('test', 4, 0) }, [L('c', 'b', 2), J('l', 'b'), S('b', 't')]),
    V({ d: P(9, 'Cả đội vừa đẩy code', -7, 0), q: N('queue', -2.4, 0, { ...hot('Chờ 40 phút'), n: 9, stuck: 1 }), c: N('ci', 2, 0, { name: 'Một máy CI: chạy 5 phút', load: 1 }) }, [J('d', 'q'), S('q', 'c')]),
    V({ d: P(1, 'Sửa một phép cộng', -5, 0), b: N('build', -1, 0), t: N('test', 3.2, 0, hot('300 bài mở trình duyệt')) }, [L('d', 'b', 1), S('b', 't')]),
  ],
  boss4: [
    V({ r: N('repo', -4, 0), a: N('server', .8, -2.6, good('Server A: tự build')), b: N('server', .8, 2.6, hot('Server B: tự build')), u: U(6, 'Mỗi người thấy một kiểu', 5.2, 0) }, [L('r', 'a', 2), L('r', 'b', 2), ['u', 'a', { rate: 3 }], ['u', 'b', { rate: 3 }]]),
    V({ g: N('registry', -4.4, 0, good('Bản v7: đã test')), s: N('server', .2, 0, dead('Server: thiếu thư viện hệ thống')), u: U(5, '', 4.4, 0) }, [L('g', 's', 2, { color: BOX }), ['u', 's', { off: true }]]),
    V({ r: N('repo', -2.4, 0, hot('Lịch sử còn khóa API')), t: N('thief', 1.8, 0, { name: 'Ai cũng đọc được' }) }, [L('r', 't', 4, { color: '#e8b95a' })]),
    V({ g: N('registry', -5, 0), a: N('staging', -.2, -2.4, good('Tiệm thử: tốt')), b: N('server', -.2, 2.4, hot('Tiệm thật: lệch 9 chỗ')), u: U(5, '', 4.2, 2.4) }, [L('g', 'a', 2, { color: BLUE }), L('g', 'b', 2, { color: BLUE }), ['u', 'b', { rate: 4, jam: true }]]),
  ],
  boss5: [
    V({ o: N('box', -4, -2.4, good('Bản trước: chạy tốt')), n: N('box', -4, 2.4, hot('Bản vừa ra')), s: N('server', .4, 0, hot('Không đăng nhập được')), u: U(9, '', 5, 0) }, [L('n', 's', 1.5, { color: BAD }), ['u', 's', { rate: 7, jam: true }]]),
    V({ a: N('server', -3.4, -2.4, good('Bản mới')), b: N('server', -3.4, 2.4, hot('Bản cũ: không có cột này')), d: N('db', 1.4, 0, { name: 'Sổ đơn: cột cũ đã xóa' }) }, [['a', 'd', { rate: 3 }], ['b', 'd', { rate: 3, jam: true }]]),
    V({ g: N('registry', -4.6, 0, hot('150 thay đổi một lần')), s: N('server', .4, 0, hot('Hỏng, tại cái nào?')), u: U(9, '', 4.8, 0) }, [J('g', 's'), ['u', 's', { rate: 4, jam: true }]]),
    V({ g: N('registry', -4.6, 0), b: N('button', -.4, 0, hot('Ai đã bấm?')), s: N('server', 3.6, 0, { name: 'Hệ thống thanh toán' }) }, [L('g', 'b', 2, { color: BLUE }), L('b', 's', 2, { color: BLUE })]),
  ],
  boss6: [
    V({ a: U(9, 'Máy mới: bình thường', -4.6, -2.6), b: U(7, 'Máy cũ: lỗi hết', -4.6, 2.6), l: N('lb', -.4, 0), s: N('cluster', 4, 0, hot('Bản mới: 100% khách')) }, [['a', 'l', { rate: 5 }], ['b', 'l', { rate: 5, jam: true }], ['l', 's', { rate: 8 }]]),
    V({ u: U(12, 'Trang chủ hỏng', -4.6, 0), s: N('cluster', .2, 0, hot('Bản mới: 6 thứ tốt, 1 thứ hỏng')), g: N('registry', 5, 0) }, [['u', 's', { rate: 7, jam: true }], L('g', 's', 1, { color: BLUE })]),
    V({ u: U(12, 'Lỗi 90 giây mỗi lần', -4.8, 0), ...Object.fromEntries([1, 2, 3].map(i => ['s' + i, N('server', 1, (i - 2) * 3.2, dead('Đang cài bản mới'))])) }, [1, 2, 3].map(i => ['u', 's' + i, { rate: 3 }])),
    V({ l: N('lb', -3.6, 0), a: N('cluster', 1.4, -2.6, { name: 'Bản cũ: 95% khách' }), b: N('cluster', 1.4, 2.6, hot('Bản mới: đơn giảm một nửa')), d: P(2, 'Không ai nhìn', 6, 2.6) }, [['l', 'a', { rate: 8 }], ['l', 'b', { rate: .8 }]]),
  ],
  boss7: [
    V({ l: N('lib', -4.6, 0, hot('Lỗ hổng vừa công bố')), c: N('ci', -.4, 0, { name: 'Có dùng không? Bản nào?' }), s: N('cluster', 4.2, 0, { name: 'Tiệm thật' }) }, [L('l', 'c', 3, { color: BAD }), L('c', 's', 2, { color: BOX })]),
    V({ t: N('thief', -5, 0), c: N('ci', -1.4, 0, hot('CI của dự án phụ')), d: N('db', 3, -2.4, hot('Database tiệm thật')), p: N('server', 3, 2.4, { name: 'Dự án phụ' }) }, [L('t', 'c', 3, { color: BAD }), L('c', 'd', 4, { color: '#e8b95a' }), L('c', 'p', 1)]),
    V({ c: N('ci', -5, 0, { name: 'CI: build v12' }), g: N('registry', -.4, 0, hot('Kho: v12, khác ruột')), s: N('cluster', 4.4, 0, { name: 'Tiệm thật' }) }, [L('c', 'g', 2, { color: BOX }), L('g', 's', 2, { color: BAD })]),
  ],
  boss8: [
    V({ a: N('gate', -4, -2.6, good('Của An: xanh')), b: N('gate', -4, 2.6, good('Của Bình: xanh')), r: N('repo', .6, 0, hot('Nhánh chính: đỏ')), d: P(12, 'Cả công ty kẹt', 5, 0) }, [L('a', 'r', 2, { color: OK }), L('b', 'r', 2, { color: OK }), J('r', 'd')]),
    V({ r: N('repo', -4.6, 0, { name: 'Git' }), a: N('cluster', .4, -2.6, good('Cụm cũ: có chỗ sửa tay')), b: N('cluster', .4, 2.6, hot('Cụm mới: đúng như Git')), u: U(7, '', 5.6, 0) }, [L('r', 'b', 3), ['u', 'a', { rate: 4 }], ['u', 'b', { rate: 4, jam: true }]]),
    V({ d: P(5, 'Không ai dám gộp', -5.6, 0), b: N('branch', -1.6, 0, hot('Thanh toán mới: 6 tuần')), r: N('repo', 2.6, 0, { name: 'Nhánh chính: đi trước 900 commit' }) }, [L('d', 'b', 3), S('b', 'r', .4)]),
    V({ ...Object.fromEntries([1, 2, 3].map(i => ['c' + i, N('ci', -3.6, (i - 2) * 3.2, { name: 'Máy CI ' + i, load: .15 })])), a: N('approve', 1.2, 0, { name: 'Đang chờ duyệt: 2 ngày', st: 'warm' }), s: N('cluster', 5.6, 0, { name: 'Tiệm thật' }) }, [...[1, 2, 3].map(i => L('c' + i, 'a', 2)), S('a', 's', .5)]),
  ],
};
