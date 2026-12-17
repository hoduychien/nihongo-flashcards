Thư mục lưu hình ảnh Irasutoya tự host cho Nihongo Studio.

Cách dùng:
1. Mở file `docs/irasutoya-picker.html` bằng trình duyệt.
2. Nhấn "Tìm trên Irasutoya", tải ảnh PNG từ irasutoya.com và lưu vào thư mục này với đúng tên file (ví dụ: `books.png`, `hospital.png`, `bento-box.png`).
   - Hỗ trợ định dạng: .png, .webp, .jpg, .jpeg, .svg
   - Hoặc lưu theo chính xác từ tiếng Nhật (ví dụ: `病院.png`, `学校.png`) để gắn riêng cho từng từ.
3. Ứng dụng sẽ tự động nhận ảnh ngay lập tức (không cần sửa code, ảnh nào chưa có sẽ tự fallback về Fluent 3D).
4. Chạy `npm run stickers:report` để xem tiến độ và cập nhật lại trang `docs/irasutoya-picker.html`.
