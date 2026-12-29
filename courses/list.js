// Danh sách khóa học. Thêm khóa mới: thêm một dòng ở đây và một thư mục cùng tên (xem CONTRIBUTING.md).
// key: chỗ cất tiến độ trong trình duyệt, đặt rồi thì đừng đổi. steps: số bước hành trình, để tính phần trăm ở trang chọn khóa.
export const COURSES = [
  { id: 'system-design', key: 'xuong-he-thong:v1', name: 'System design', head: 'Dựng một hệ thống từ 10 tới 100 triệu khách', gist: 'Bạn mở tiệm trà bán online. Khách đông dần, hệ thống hỏng dần, và mỗi lần hỏng bạn học một cách sửa.',
    learn: ['Chia tải', 'Cache', 'Database', 'Hàng đợi', 'Chịu lỗi', 'Nhiều vùng'], seo: 'Học system design bằng cách tự dựng: một tiệm trà online lớn dần từ 10 tới 100 triệu khách, gặp từng sự cố, chọn cách xử lý và thấy ngay hậu quả trên mô hình 3D.', concepts: 36, steps: 44 },
  { id: 'cicd', key: 'xuong-cicd:v1', name: 'CI/CD', head: 'Dựng một dây chuyền ra bản cho đội từ 1 tới 300 người', gist: 'Bạn viết app đặt bánh cho một tiệm bánh. Đội đông dần, mỗi lần ra bản lại hỏng một kiểu, và bạn dựng dần dây chuyền tự động.',
    learn: ['Git', 'Kiểm tra tự động', 'Đóng gói', 'Ra bản an toàn', 'Bảo vệ dây chuyền', 'GitOps'], seo: 'Học CI/CD bằng cách tự dựng: một đội viết app lớn dần từ 1 tới 300 người, gặp từng sự cố khi ra bản, chọn cách xử lý và thấy ngay hậu quả trên mô hình 3D.', concepts: 36, steps: 43 },
  { id: 'api-security', key: 'xuong-api-bao-mat:v1', name: 'API và bảo mật', head: 'Dựng một API mà một triệu khách tin được', gist: 'Bạn mở tiệm cho thuê tủ gửi đồ. Khách gọi API đông dần, rồi kẻ xấu cũng tới, và mỗi lần vỡ chuyện bạn thêm một chốt chặn.',
    learn: ['Thiết kế API', 'Đăng nhập', 'Phân quyền', 'Chặn tấn công', 'Giữ bí mật', 'Nghĩ như kẻ xấu'], seo: 'Học thiết kế API và bảo mật bằng cách tự dựng: tiệm tủ gửi đồ lớn dần từ 50 tới 1 triệu khách, gặp từng sự cố, chọn chốt chặn và thấy ngay hậu quả trên mô hình 3D.', concepts: 38, steps: 46 },
];
