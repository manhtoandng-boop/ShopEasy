# KẾ HOẠCH THỰC HIỆN DỰ ÁN SHOPEASY

## 1. Thông tin dự án

- Tên dự án: ShopEasy
- Loại dự án: Website thương mại điện tử
- Nhóm thực hiện: Nhóm 4
- Môn học: Web Design and Development
- Công nghệ chính: Next.js, React, Node.js, Express.js và MySQL.

## 2. Mục tiêu dự án

Xây dựng một website bán hàng trực tuyến mô phỏng cửa hàng kinh doanh các sản phẩm công nghệ.

Website cần có những chức năng cơ bản như xem sản phẩm, tìm kiếm, lọc sản phẩm, quản lý giỏ hàng và đặt hàng. Ngoài ra, dữ liệu sản phẩm và đơn hàng cần được lưu trữ trong cơ sở dữ liệu.

## 3. Phạm vi dự án

### 3.1. Các chức năng thực hiện

- Xây dựng giao diện trang chủ.
- Hiển thị danh sách sản phẩm.
- Tìm kiếm và lọc sản phẩm.
- Xem thông tin chi tiết sản phẩm.
- Thêm, sửa số lượng và xóa sản phẩm trong giỏ hàng.
- Tính tổng tiền đơn hàng.
- Nhập thông tin khách hàng.
- Hỗ trợ thanh toán COD và chuyển khoản ngân hàng.
- Lưu thông tin đơn hàng vào MySQL.
- Xây dựng trang giới thiệu.
- Kiểm tra giao diện trên máy tính, máy tính bảng và điện thoại.

### 3.2. Những phần chưa thực hiện hoặc chưa hoàn thiện

- Triển khai website lên máy chủ để người khác có thể truy cập từ Internet.
- Hoàn thiện các yêu cầu về đánh giá hiệu năng.
- Tích hợp công cụ theo dõi và ghi nhận lỗi.
- Hoàn thiện các minh chứng về nhận xét và góp ý giữa các nhóm.

## 4. Kế hoạch thực hiện

| Giai đoạn | Công việc | Kết quả |
|---|---|---|
| 1. Khảo sát và chuẩn bị | Xác định yêu cầu và các chức năng của website | Hoàn thành |
| 2. Xây dựng giao diện | Tạo trang chủ, danh sách sản phẩm và các trang cần thiết | Hoàn thành |
| 3. Xây dựng database | Tạo các bảng products, orders, order_items và payments | Hoàn thành |
| 4. Xây dựng backend | Kết nối MySQL và xử lý API | Hoàn thành |
| 5. Phát triển chức năng | Tìm kiếm, lọc, giỏ hàng và đặt hàng | Hoàn thành |
| 6. Chuyển đổi công nghệ | Chuyển dự án sang Next.js | Hoàn thành |
| 7. Kiểm thử | Kiểm tra chức năng và giao diện responsive | Hoàn thành |
| 8. Hoàn thiện tài liệu | Cập nhật README, ERD và bảng kiểm thử | Đang thực hiện |
| 9. Hoàn thiện minh chứng | Chuẩn bị ảnh, kết quả Lighthouse và phản hồi nhóm | Chưa hoàn thành |

## 5. Phân công công việc

Bảng dưới đây dùng để ghi nhận công việc thực tế của từng thành viên. Cần bổ sung tên thành viên theo phân công của nhóm.

| Công việc | Thành viên phụ trách | Trạng thái |
|---|---|---|
| Xây dựng giao diện website | Bổ sung tên | Hoàn thành |
| Xây dựng chức năng frontend | Bổ sung tên | Hoàn thành |
| Xây dựng backend và API | Bổ sung tên | Hoàn thành |
| Thiết kế cơ sở dữ liệu | Bổ sung tên | Hoàn thành |
| Kiểm thử và ghi nhận lỗi | Bổ sung tên | Hoàn thành |
| Viết tài liệu và chuẩn bị minh chứng | Bổ sung tên | Đang thực hiện |

## 6. Công nghệ sử dụng

- Next.js và React: Xây dựng giao diện và các trang của website.
- Tailwind CSS: Thiết kế giao diện.
- Node.js và Express.js: Xử lý các yêu cầu phía backend.
- MySQL: Lưu trữ thông tin sản phẩm, đơn hàng và thanh toán.
- Git và GitHub: Quản lý mã nguồn và theo dõi quá trình thực hiện dự án.

## 7. Khó khăn trong quá trình thực hiện

Trong quá trình xây dựng dự án, nhóm gặp một số vấn đề:

- Việc kết nối frontend, backend và database cần được cấu hình chính xác.
- Cần xử lý việc lưu thông tin giỏ hàng khi người dùng tải lại trang.
- Cần kiểm tra dữ liệu đơn hàng để tránh lưu thiếu thông tin.
- Việc chuyển dự án từ React/Vite sang Next.js cần điều chỉnh lại cấu trúc và cách lấy dữ liệu.
- Cần kiểm tra giao diện trên nhiều kích thước màn hình khác nhau.

Các vấn đề trên đã được xử lý trong quá trình phát triển và kiểm thử.

## 8. Những công việc cần tiếp tục

- Hoàn thiện wireframe và biên bản họp nhóm.
- Kiểm tra và bổ sung các nhánh, commit và Pull Request trên GitHub.
- Thực hiện kiểm tra hiệu năng bằng Lighthouse.
- Bổ sung minh chứng về phản hồi giữa các nhóm.
- Xem xét yêu cầu sử dụng PostgreSQL và triển khai website lên máy chủ.

## 9. Kết luận

Dự án ShopEasy đã hoàn thành các chức năng chính của một website thương mại điện tử mô phỏng. Người dùng có thể xem sản phẩm, tìm kiếm, lọc sản phẩm, quản lý giỏ hàng và đặt hàng.

Nhóm đã thực hiện kiểm thử các chức năng và kiểm tra giao diện trên nhiều kích thước màn hình. Trong thời gian tiếp theo, nhóm sẽ tiếp tục hoàn thiện tài liệu, bổ sung minh chứng và xử lý những yêu cầu còn thiếu theo tiêu chí đánh giá của môn học.