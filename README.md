# ShopEasy - Website thương mại điện tử

## 1. Giới thiệu

ShopEasy là website thương mại điện tử mô phỏng một cửa hàng chuyên kinh doanh các sản phẩm công nghệ. Website cho phép người dùng xem danh sách sản phẩm, tìm kiếm, lọc sản phẩm theo danh mục, xem chi tiết sản phẩm, thêm sản phẩm vào giỏ hàng và đặt hàng trực tuyến.

Dự án được xây dựng bằng Next.js và React. Dữ liệu sản phẩm và đơn hàng được lưu trữ trong MySQL.

## 2. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| Next.js | Xây dựng website |
| React | Xây dựng giao diện và các thành phần |
| Tailwind CSS | Thiết kế giao diện |
| Node.js | Môi trường chạy ứng dụng |
| Express.js | Xử lý API phía backend |
| MySQL | Quản lý cơ sở dữ liệu |
| mysql2 | Kết nối Node.js với MySQL |

## 3. Các chức năng chính

- Hiển thị danh sách sản phẩm từ database.
- Tìm kiếm sản phẩm.
- Lọc sản phẩm theo danh mục.
- Xem thông tin chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Thay đổi số lượng sản phẩm trong giỏ hàng.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng tiền.
- Nhập thông tin khách hàng khi đặt hàng.
- Hỗ trợ thanh toán khi nhận hàng và chuyển khoản ngân hàng.
- Lưu thông tin đơn hàng vào database.
- Hiển thị thông báo sau khi đặt hàng thành công.

## 4. Cấu trúc thư mục

Cấu trúc chính của dự án:

```text
ShopEasy/
├── app/
│   ├── about/
│   │   └── page.jsx
│   ├── api/
│   │   └── orders/
│   │       └── route.js
│   ├── cart/
│   │   └── page.jsx
│   ├── checkout/
│   │   └── page.jsx
│   ├── products/
│   │   └── [id]/
│   │       └── page.jsx
│   ├── success/
│   │   └── page.jsx
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── components/
│   ├── AddToCartButton.jsx
│   ├── CartProvider.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   └── ProductBrowser.jsx
├── database/
│   ├── ERD.md
│   ├── schema.sql
│   └── shopeasy_schema_and_seed.sql
├── docs/
│   └── evidence/
│       ├── 01-hompage.png
│       ├── 02-filter.png
│       ├── 03-search.png
│       ├── 04-product-detail.png
│       ├── 05-cart.png
│       ├── 06-checkout-success.png
│       ├── desktop.png
│       ├── mobile.png
│       ├── tablet.png
│       ├── PROJECT-PLAN.md
│       └── TESTING.md
├── lib/
│   ├── db.js
│   └── format.js
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── .env.example
├── .gitignore
├── MIGRATION_NOTES.md
├── next.config.mjs
├── package.json
├── package-lock.json
└── postcss.config.mjs
```

## 5. Cơ sở dữ liệu

Dự án sử dụng MySQL với tên database là `shopeasy_db`.

Hiện tại database gồm 4 bảng:

| Tên bảng | Chức năng |
|---|---|
| products | Lưu thông tin sản phẩm |
| orders | Lưu thông tin đơn hàng |
| order_items | Lưu các sản phẩm thuộc từng đơn hàng |
| payments | Lưu thông tin thanh toán |

Các bảng được liên kết với nhau bằng khóa chính và khóa ngoại.

- Một đơn hàng có thể chứa nhiều sản phẩm.
- Một sản phẩm có thể xuất hiện trong nhiều đơn hàng.
- Mỗi đơn hàng có tối đa một bản ghi thanh toán.

Sơ đồ cơ sở dữ liệu được lưu trong file `database/ERD.md`.

### Tạo database

Sử dụng MySQL và chạy file SQL:

`database/shopeasy_schema_and_seed.sql`

Có thể mở MySQL Workbench, chọn file SQL trên và thực thi để tạo database, các bảng và thêm dữ liệu sản phẩm ban đầu.

## 6. Cấu hình kết nối

### 6.1. Cấu hình frontend

Tạo file `.env.local` tại thư mục gốc của dự án, dựa trên file `.env.example`.

Nội dung cấu hình:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=shopeasy_db
BACKEND_URL=http://localhost:3001
```

Thay `your_mysql_password` bằng mật khẩu MySQL đang sử dụng trên máy tính.

### 6.2. Cấu hình backend

Trong thư mục `backend`, tạo file `.env` dựa trên `backend/.env.example`.

Điền thông tin kết nối MySQL tương ứng với cấu hình frontend và giữ nguyên các biến khác nếu file mẫu có yêu cầu.

**Lưu ý:** Không chia sẻ mật khẩu database và không đưa các file `.env` chứa thông tin thật lên GitHub.

## 7. Hướng dẫn cài đặt và chạy chương trình

### Bước 1: Mở thư mục dự án

Mở VS Code và chọn thư mục dự án ShopEasy.

### Bước 2: Cài đặt thư viện frontend

Mở Terminal tại thư mục gốc của dự án và chạy:

```bash
npm install
```

### Bước 3: Cài đặt thư viện backend

Mở một Terminal khác và chạy:

```bash
cd backend
npm install
```

### Bước 4: Khởi động MySQL

Kiểm tra MySQL Server đang hoạt động và database `shopeasy_db` đã được tạo.

### Bước 5: Khởi động backend

Tại Terminal đang ở thư mục `backend`, chạy:

```bash
node server.js
```

Backend sử dụng cổng `3001`.

Nếu khởi động thành công, Terminal sẽ hiển thị thông báo kết nối MySQL thành công và API đang lắng nghe trên cổng `3001`.

### Bước 6: Khởi động frontend

Mở một Terminal khác tại thư mục gốc của dự án và chạy:

```bash
npm run dev
```

Sau đó truy cập website tại:

`http://localhost:3000`

**Lưu ý:** Khi kiểm tra chức năng đặt hàng, cần đảm bảo MySQL và backend vẫn đang chạy.

## 8. Các trang của website

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang chủ, hiển thị danh sách sản phẩm |
| `/products/[id]` | Trang chi tiết sản phẩm |
| `/cart` | Trang giỏ hàng |
| `/checkout` | Trang đặt hàng |
| `/success` | Trang thông báo đặt hàng thành công |
| `/about` | Trang giới thiệu |

## 9. Cách hoạt động của chương trình

- Trang chủ lấy danh sách sản phẩm từ MySQL thông qua file `lib/db.js`.
- Trang chi tiết sản phẩm lấy dữ liệu theo ID từ database.
- Giỏ hàng được quản lý bằng React Context và lưu trên trình duyệt bằng `localStorage`.
- Khi người dùng đặt hàng, website gửi thông tin đến API `/api/orders`.
- API Next.js chuyển yêu cầu đến backend Express.
- Backend kiểm tra thông tin đơn hàng và lưu dữ liệu vào các bảng `orders`, `order_items` và `payments` trong MySQL.
- Sau khi đặt hàng thành công, người dùng được chuyển đến trang `/success`.

## 10. Kiểm tra và chạy phiên bản production

Để kiểm tra dự án có build thành công hay không, chạy tại thư mục gốc của dự án:

```bash
npm run build
```

Nếu build thành công, có thể chạy phiên bản production bằng:

```bash
npm run start
```

Website sẽ chạy tại:

`http://localhost:3000`

Khi kiểm tra các chức năng cần kết nối database, cần đảm bảo MySQL và backend vẫn đang hoạt động.

## 11. Tài liệu dự án

Các tài liệu và hình ảnh kiểm thử được lưu trong thư mục `docs/evidence/`.

- `docs/evidence/PROJECT-PLAN.md`: Kế hoạch dự án.
- `docs/evidence/TESTING.md`: Các bước kiểm thử chức năng.
- `docs/evidence/`: Hình ảnh giao diện trên desktop, tablet, mobile và kết quả kiểm thử.
- `database/ERD.md`: Sơ đồ cơ sở dữ liệu.

---

**ShopEasy - Đồ án xây dựng website thương mại điện tử.**