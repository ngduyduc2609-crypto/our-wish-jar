# Nhật ký chung, giao diện gọn hơn

## Trải nghiệm
- Thêm trang **Nhật ký** để Thu Thủy và Duy Đức viết, đọc và lưu lại tâm sự riêng tư cùng nhau.
- Mỗi mục có lời nhắn, ngày tạo và tên người viết; người viết được sửa hoặc xóa mục của mình.
- Giữ trang thoáng: một nút viết rõ ràng, biểu mẫu gọn, dòng thời gian nhẹ và trạng thái trống đơn giản.
- Giảm chật thanh điều hướng bằng bốn lối tắt chính (Nhà, Điều ước, Kỷ niệm, Nhật ký) và gom Ăn gì, Làm gì, Dấu ấn vào mục **Thêm**.

## Kỹ thuật
- Tạo nơi lưu nhật ký với quyền đọc dành cho thành viên và quyền thêm/sửa/xóa chỉ dành cho chủ bài; không cấp quyền cho khách.
- Thêm trang TanStack riêng, truy vấn/lưu qua client hiện có, metadata riêng và bản dịch Việt/Anh/Trung.
- Cập nhật thanh điều hướng gọn trên mobile và desktop; bổ sung kiểm thử cho quyền chỉnh sửa theo chủ bài nếu có mẫu kiểm thử phù hợp.
- Kiểm tra luồng ghi, sửa, xóa và tải lại; xác nhận bản dựng không có lỗi.