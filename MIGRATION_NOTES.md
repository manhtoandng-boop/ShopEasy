# Ghi chú chuyển đổi Vite + React sang Next.js

## Những gì đã chuyển
- Thay frontend Vite bằng Next.js App Router.
- Chuyển trang chủ sang `app/page.jsx`; dữ liệu sản phẩm được đọc trực tiếp từ MySQL trong Server Component (`lib/db.js`).
- Thêm trang chi tiết `/products/[id]`, cũng đọc MySQL trong Server Component. Đây là trang động thứ hai sử dụng dữ liệu database.
- Chuyển giỏ hàng, checkout, success và thêm About sang App Router.
- Thêm Next.js Route Handler `app/api/orders/route.js` làm proxy tới Express API tạo đơn hàng hiện có.
- Giữ Express cho nghiệp vụ tạo đơn hàng/transaction; chuyển cổng mặc định thành 3001 để tránh trùng cổng Next dev 3000.
- Xóa các file Vite cũ và các dấu conflict marker trong package/config cũ.
- Không đưa `backend/.env` có thông tin đăng nhập từ ZIP gốc vào bản chuyển đổi.

## Bắt buộc làm trước khi chạy
1. Kiểm tra schema thật của bảng `products`, đặc biệt các cột `id`, `name`, `price`, `stock`, `category`, `image` hoặc `image_url`, `description`, `rating`, `reviews`, `tag`. Điều chỉnh mapping trong `lib/db.js` nếu tên cột khác.
2. Tạo `.env.local` từ `.env.example` ở thư mục gốc.
3. Tạo `backend/.env` từ `backend/.env.example`.
4. Điền thông tin DB thật; không commit hai file env này.
5. Cài dependencies ở root: `npm install`.
6. Cài dependencies backend: `cd backend && npm install`.
7. Chạy backend ở terminal thứ nhất: `cd backend && npm run dev` (hoặc `npm start`).
8. Chạy Next.js ở terminal thứ hai: `npm run dev` tại thư mục gốc.
9. Kiểm thử sản phẩm, giỏ hàng, checkout và đơn hàng với database test trước khi deploy.

## Lưu ý triển khai
- Next.js cần Node.js hosting (ví dụ VPS hoặc nền tảng hỗ trợ Next.js). GitHub Pages không chạy được Server Components cần kết nối MySQL.
- Đặt `BACKEND_URL` thành URL backend Express thật khi deploy.
- Không thể xác nhận build và luồng database ở môi trường tạo bản chuyển đổi vì không có thông tin kết nối database của nhóm.
