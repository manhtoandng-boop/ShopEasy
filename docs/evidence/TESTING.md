# BẢNG KIỂM THỬ WEBSITE SHOPEASY

## 1. Thông tin kiểm thử

- Tên dự án: ShopEasy
- Ngày kiểm thử: 28/11/2026
- Môi trường kiểm thử: Localhost
- Trình duyệt: Google Chrome
- Cơ sở dữ liệu: MySQL
- Kết quả: Các chức năng đã kiểm tra đều hoạt động bình thường.

## 2. Kiểm thử chức năng

| STT | Chức năng | Cách kiểm tra | Kết quả thực tế | Trạng thái |
|---|---|---|---|---|
| 1 | Hiển thị sản phẩm | Mở trang chủ | Danh sách sản phẩm hiển thị bình thường | Đạt |
| 2 | Tìm kiếm | Nhập tên sản phẩm | Tìm kiếm hoạt động bình thường | Đạt |
| 3 | Lọc sản phẩm | Chọn danh mục | Sản phẩm được lọc đúng | Đạt |
| 4 | Chi tiết sản phẩm | Chọn một sản phẩm | Thông tin chi tiết hiển thị bình thường | Đạt |
| 5 | Thêm vào giỏ hàng | Nhấn nút thêm vào giỏ hàng | Sản phẩm được thêm thành công | Đạt |
| 6 | Cập nhật số lượng | Tăng và giảm số lượng | Số lượng được cập nhật | Đạt |
| 7 | Xóa sản phẩm | Nhấn nút xóa | Sản phẩm được xóa thành công | Đạt |
| 8 | Tính tổng tiền | Thay đổi số lượng | Tổng tiền tự động cập nhật | Đạt |
| 9 | Đặt hàng COD | Nhập thông tin và chọn COD | Đặt hàng thành công | Đạt |
| 10 | Đặt hàng chuyển khoản | Nhập thông tin và chọn chuyển khoản | Đặt hàng thành công | Đạt |
| 11 | Trang thành công | Hoàn tất đặt hàng | Website chuyển đến trang thông báo thành công | Đạt |
| 12 | Lưu đơn hàng | Kiểm tra bảng orders | Thông tin đơn hàng được lưu | Đạt |
| 13 | Lưu chi tiết đơn hàng | Kiểm tra bảng order_items | Chi tiết sản phẩm được lưu | Đạt |
| 14 | Lưu thanh toán | Kiểm tra bảng payments | Thông tin thanh toán được lưu | Đạt |

## 3. Kiểm thử giao diện responsive

Website được kiểm tra bằng chế độ Responsive trong Chrome DevTools.

| STT | Thiết bị | Kích thước | Kết quả | Trạng thái |
|---|---|---|---|---|
| 1 | Desktop | 1366 × 768 | Giao diện hiển thị bình thường | Đạt |
| 2 | Tablet | 768 × 1024 | Giao diện hiển thị bình thường | Đạt |
| 3 | Mobile | 390 × 844 | Giao diện hiển thị bình thường | Đạt |

## 4. Kiểm tra Backend

- Địa chỉ kiểm tra: `http://localhost:3001/api/health`
- Kết quả: Backend phản hồi bình thường.
- Kết nối MySQL: Thành công.

## 5. Ảnh minh chứng

Các ảnh kiểm thử được lưu trong thư mục `docs/evidence/`.

| Tên ảnh | Nội dung |
|---|---|
| desktop.png | Giao diện Desktop |
| tablet.png | Giao diện Tablet |
| mobile.png | Giao diện Mobile |
| 01-homepage.png | Trang chủ |
| 02-search-filter.png | Tìm kiếm và lọc sản phẩm |
| 03-product-detail.png | Chi tiết sản phẩm |
| 04-cart.png | Giỏ hàng |
| 05-checkout-success.png | Đặt hàng thành công |

## 6. Kết luận

Sau khi kiểm tra, các chức năng đã thực hiện đều hoạt động bình thường. Website có thể hiển thị sản phẩm, tìm kiếm, lọc sản phẩm, quản lý giỏ hàng và đặt hàng bằng hai phương thức COD và chuyển khoản ngân hàng.

Thông tin đơn hàng và thanh toán được lưu vào MySQL. Giao diện cũng đã được kiểm tra ở ba kích thước màn hình Desktop, Tablet và Mobile.

Các kết quả kiểm thử và ảnh minh chứng được lưu trong thư mục `docs/evidence/` để phục vụ việc đánh giá dự án.