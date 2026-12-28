// Cảnh 3D cho từng sự cố trong ca trực đêm: mô hình phải kể đúng chuyện mà đề đang hỏi.
const J = { jam: true, rate: 9 }, N = (k, x, z, o) => ({ k, x, z, ...o }), V = (nodes, links) => ({ only: [], nodes, links });
const hot = (name, load) => ({ name, st: 'hot', ...(load && { load }) }), dead = name => ({ name, st: 'dead' }), U = (n, name, x = -5, z = 0) => N('users', x, z, { n, ...(name && { name }) });
export const SCENES = {
  boss2: [
    V({ u: U(12), s: N('server', 0, 0, hot('Server duy nhất', .95)), db: N('db', 4.4, 0) }, [['u', 's', J], ['s', 'db', { rate: 4 }]]),
    V({ u: U(12), ...Object.fromEntries([1, 2, 3, 4, 5].map(i => ['s' + i, N('server', 2, (i - 3) * 2.3, i === 3 ? dead('Máy 3 treo') : { name: 'Máy ' + i, load: .5 })])) }, [1, 2, 3, 4, 5].map(i => ['u', 's' + i, { rate: 3, color: i === 3 ? '#d9705a' : undefined }])),
    V({ u: U(4, '', -5, -2.4), v: U(5, 'Bị đăng xuất, mất giỏ', -5, 2.4), a: N('server', 1.6, -2.4, { name: 'Máy A', load: .3 }), b: N('server', 1.6, 2.4, dead('Máy B vừa tắt')) }, [['u', 'a', { rate: 3 }], ['v', 'b', { rate: 1 }]]),
  ],
  boss3: [
    V({ u: U(3, 'Vài lượt tìm mỗi phút'), s: N('cluster', 0, 0, { load: .1 }), db: N('db', 4.8, 0, hot('Đọc cả 20 triệu dòng', .9)) }, [['u', 's', { rate: .6 }], ['s', 'db', { slow: true, rate: 1 }]]),
    V({ u: U(14, '30 nghìn lượt/giây'), s: N('cluster', 0, 0, { load: .3 }), db: N('db', 4.8, 0, hot('Cùng một câu hỏi', .98)) }, [['u', 's', { rate: 12 }], ['s', 'db', J]]),
    V({ u: U(6, 'Khách đặt hàng', -5, -2.2), r: N('monitor', -4.6, 2.6, { name: 'Báo cáo cuối ngày' }), db: N('db', 2.4, 0, hot('Database', .96)) }, [['u', 'db', { slow: true, rate: 2 }], ['r', 'db', J]]),
    V({ s: N('cluster', -4, 0, { name: 'Cụm server', load: .2 }), db: N('db', 1, 0, hot('Bản chính (ghi)', .99)), r1: N('replica', 5, -2, { name: 'Bản sao 1', load: .3 }), r2: N('replica', 5, 2, { name: 'Bản sao 2', load: .3 }) }, [['s', 'db', J], ['db', 'r1', { oneway: true, rate: 4 }], ['db', 'r2', { oneway: true, rate: 4 }]]),
  ],
  boss4: [
    V({ st: N('storage', -3, 0, { name: 'Kho ở Việt Nam' }), a: U(6, 'Khách Việt Nam', -4, -4), b: U(7, 'Khách châu Âu: giật', 7, 1.6) }, [['a', 'st', { rate: 6 }], ['b', 'st', { slow: true, rate: 3, size: .17 }]]),
    V({ u: U(7), ...Object.fromEntries([1, 2, 3, 4].map(i => ['s' + i, N('server', 2, (i - 2.5) * 2.5, i === 2 ? { name: 'Máy 2: có PDF', st: 'good' } : { name: `Máy ${i}: không có` })])) }, [1, 2, 3, 4].map(i => ['u', 's' + i, { rate: 2 }])),
    V({ u: U(8, 'Thấy logo cũ'), c: N('cdn', 0, 0, hot('CDN: logo cũ')), st: N('storage', 5, 0, { name: 'Kho: logo mới', st: 'good' }) }, [['u', 'c', { rate: 6 }], ['c', 'st', { off: true }]]),
  ],
  boss5: [
    V({ u: U(8, 'Chờ 4 phút'), s: N('server', 0, 0, hot('Đang xử lý video', .97)), st: N('storage', 5, 0) }, [['u', 's', { slow: true, rate: 2, size: .18 }], ['s', 'st', { slow: true, rate: 1, size: .18 }]]),
    V({ q: N('queue', -4.4, 0, { name: 'Hàng đợi giao lại', n: 5 }), a: N('worker', 0, -2.3, dead('Gửi xong rồi chết')), b: N('worker', 0, 2.3, hot('Gửi lần nữa')), u: U(2, 'Nhận 2 email', 4.6, 0) }, [['q', 'a', { rate: 2, oneway: true }], ['q', 'b', { rate: 2, oneway: true }], ['b', 'u', { rate: 2, oneway: true }]]),
    V({ o: N('svc', -4.6, 0, { name: 'Đặt hàng' }), t: N('bus', -.6, 0, { name: 'Đang phát: đơn mới' }), k: N('svc', 3.8, -3, { name: 'Bếp', col: '#ffe9a8' }), w: N('svc', 3.8, 0, { name: 'Kho', col: '#ffd9e4' }), p: N('svc', 3.8, 3, { ...hot('Phân tích: chưa nghe'), col: '#c9f5e0' }) }, [['o', 't', { rate: 3, oneway: true }], ['t', 'k', { rate: 3, oneway: true }], ['t', 'w', { rate: 3, oneway: true }]]),
  ],
  boss6: [
    V({ u: U(8, 'Chờ 45 giây'), h: N('web', -.8, 0, hot('Trang chủ đứng đợi')), m: N('svc', 3.8, -2.4, { name: 'Menu: 20 ms' }), g: N('svc', 3.8, 2.4, { ...hot('Gợi ý món: 45 giây'), col: '#ffe9a8' }) }, [['u', 'h', { slow: true, rate: 2 }], ['h', 'm', { rate: 5 }], ['h', 'g', { slow: true, rate: 1 }]]),
    V({ u: U(14, '10 nghìn máy, cùng 1 giây'), s: N('server', 1.6, 0, dead('Vừa dậy lại ngã')) }, [['u', 's', { ...J, rate: 14 }]]),
    V({ p: U(3, 'Đối tác: 20 nghìn lần/phút', -4.6, -2.6), u: U(6, 'Khách thường', -4.6, 2.6), a: N('cluster', 1.8, 0, hot('API của bạn', .97)) }, [['p', 'a', { ...J, rate: 14 }], ['u', 'a', { slow: true, rate: 1.5 }]]),
    V({ u: U(8, 'Lần nào cũng chờ'), o: N('server', -.4, 0, hot('Đợi hết timeout', .92)), m: N('mail', 4, 0, dead('SMS bên thứ ba')) }, [['u', 'o', { slow: true, rate: 3 }], ['o', 'm', { rate: 3 }]]),
  ],
  boss7: [
    V({ d: N('server', -4, 0, { name: 'Lệnh xóa nhầm', st: 'hot' }), a: N('db', .6, 0, hot('Bản chính: 0 khách')), b: N('replica', 4.8, 0, hot('Dự phòng: 0 khách')) }, [['d', 'a', J], ['a', 'b', { oneway: true, rate: 5, color: '#d9705a' }]]),
    V({ u: U(5), s: N('server', -.6, 0, { name: 'Tạo đơn, trừ kho' }), a: N('shard', 4, -2, { name: 'Bảng đơn: +1', st: 'good' }), b: N('shard', 4, 2, hot('Bảng kho: chưa trừ')) }, [['u', 's', { rate: 3 }], ['s', 'a', { rate: 3 }], ['s', 'b', { off: true }]]),
    V({ ...Object.fromEntries([1, 2, 3].map(i => ['s' + i, N('server', -3, (i - 2) * 2.6, hot(`Máy ${i}: 8 giờ rồi, gửi!`))])), u: U(1, 'Sếp: 3 báo cáo', 3, 0) }, [1, 2, 3].map(i => ['s' + i, 'u', { rate: 2, oneway: true }])),
    V({ u1: U(5, 'Khách Hà Nội', -4, -2.7), u2: U(5, 'Khách Sài Gòn', -4, 2.7), a: N('db', 2, -2.7, { name: 'Hà Nội: 120 thích' }), b: N('db', 2, 2.7, { name: 'Sài Gòn: 118 thích' }) }, [['u1', 'a', { rate: 3 }], ['u2', 'b', { rate: 3 }], ['a', 'b', { off: true }]]),
  ],
  boss8: [
    V({ u: U(5), s: N('server', -.4, 0, hot('Bản mới vừa lên')), db: N('db', 4, 0) }, [['u', 's', { rate: 3 }], ['s', 'db', { rate: 3 }]]),
    V({ u: U(4, 'Lâu lâu lại hỏi: có tin chưa?'), s: N('server', 2, 0, { name: 'Có tin từ 29 giây trước', st: 'good' }) }, [['u', 's', { rate: .5, slow: true }]]),
    V({ u: U(5, 'Gõ: banh mi'), s: N('server', -.4, 0), db: N('db', 4.2, 0, hot('Không có “banh mi”')) }, [['u', 's', { rate: 3 }], ['s', 'db', { rate: 3 }]]),
    V({ u: U(9, 'App chậm quá!'), g: N('gateway', -1, 0), ...Object.fromEntries([1, 2, 3, 4].map(i => ['s' + i, N('svc', 3.2, (i - 2.5) * 2.2, { name: '???' })])) }, [['u', 'g', { slow: true, rate: 4 }], ...[1, 2, 3, 4].map(i => ['g', 's' + i, { slow: true, rate: 1.5 }])]),
  ],
};
