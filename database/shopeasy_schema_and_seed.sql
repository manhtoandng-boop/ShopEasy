-- ShopEasy database schema and original product seed data
-- Target: MySQL 8.0+ (tested design for MySQL 8.4)
-- Product names, prices, categories, ratings, reviews, images, descriptions
-- and tags are copied from the original src/data/products.js.
-- The original source has no stock field, so products.stock is NULL (untracked).

CREATE DATABASE IF NOT EXISTS shopeasy_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE shopeasy_db;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  stock INT UNSIGNED NULL DEFAULT NULL,
  rating DECIMAL(2,1) NOT NULL DEFAULT 0.0,
  reviews INT UNSIGNED NOT NULL DEFAULT 0,
  image TEXT NULL,
  description TEXT NULL,
  tag VARCHAR(100) NULL,
  PRIMARY KEY (id),
  KEY idx_products_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_code VARCHAR(32) NOT NULL,
  customer_name VARCHAR(150) NOT NULL,
  phone VARCHAR(11) NOT NULL,
  email VARCHAR(254) NOT NULL,
  address VARCHAR(500) NOT NULL,
  total_amount DECIMAL(14,2) NOT NULL,
  payment_method VARCHAR(100) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_orders_order_code (order_code),
  KEY idx_orders_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id BIGINT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  KEY idx_order_items_order_id (order_id),
  KEY idx_order_items_product_id (product_id),
  CONSTRAINT fk_order_items_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_order_items_product
    FOREIGN KEY (product_id) REFERENCES products(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id BIGINT UNSIGNED NOT NULL,
  amount DECIMAL(14,2) NOT NULL,
  payment_method VARCHAR(100) NOT NULL,
  payment_status VARCHAR(30) NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_payments_order_id (order_id),
  CONSTRAINT fk_payments_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Import original product data. Existing product IDs are updated on rerun.
INSERT INTO products
  (id, name, category, price, stock, rating, reviews, image, description, tag)
VALUES
  (1, 'Tai nghe Bluetooth High-End', 'Âm thanh', 1290000, NULL, 4.8, 120, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 'Âm thanh sống động, chống ồn chủ động ANC, pin 30 giờ.', 'Bán chạy'),
  (2, 'Đồng hồ thông minh FitPro', 'Phụ kiện', 2490000, NULL, 4.9, 85, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 'Đo nhịp tim, SpO2, màn hình AMOLED sắc nét.', 'Mới'),
  (3, 'Chuột không dây Ergonomics', 'Phụ kiện', 650000, NULL, 4.7, 64, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500', 'Thiết kế công thái học, cảm biến 4000 DPI.', 'Giảm giá'),
  (4, 'Bàn phím cơ RGB Pro', 'Máy tính', 1850000, NULL, 4.9, 210, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500', 'Switch cơ học cao cấp, đèn nền RGB.', 'Nổi bật'),
  (5, 'Loa Bluetooth Kháng Nước', 'Âm thanh', 990000, NULL, 4.6, 45, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 'Chống nước IPX7, âm bass mạnh mẽ.', 'Bán chạy'),
  (6, 'Webcam Ultra HD 4K', 'Máy tính', 1450000, NULL, 4.5, 38, 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500', 'Tự động lấy nét, mic đôi lọc tiếng ồn.', 'Mới'),
  (7, 'Tai nghe Bluetooth Sony WH-CH720N', 'Âm thanh', 2490000, NULL, 4.8, 125, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600', 'Tai nghe không dây chống ồn, âm thanh chất lượng cao.', 'Bán chạy'),
  (8, 'Loa Bluetooth JBL Flip 6', 'Âm thanh', 2790000, NULL, 4.9, 98, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600', 'Loa Bluetooth nhỏ gọn, âm thanh mạnh mẽ.', 'Nổi bật'),
  (9, 'Micro thu âm USB', 'Âm thanh', 1290000, NULL, 4.6, 45, 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600', 'Micro thu âm phù hợp cho học tập và làm việc.', 'Mới'),
  (10, 'Bàn phím cơ Gaming RGB', 'Phụ kiện', 1590000, NULL, 4.8, 87, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600', 'Bàn phím cơ có đèn RGB, trải nghiệm gõ tốt.', 'Bán chạy'),
  (11, 'Chuột không dây Logitech', 'Phụ kiện', 590000, NULL, 4.7, 112, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600', 'Chuột không dây thiết kế tiện lợi, kết nối ổn định.', 'Phổ biến'),
  (12, 'Webcam Full HD 1080P', 'Phụ kiện', 890000, NULL, 4.5, 56, 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600', 'Webcam Full HD dành cho học trực tuyến và họp online.', 'Mới'),
  (13, 'Balo Laptop chống sốc', 'Phụ kiện', 750000, NULL, 4.6, 73, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600', 'Balo thời trang, nhiều ngăn tiện dụng.', 'Ưu đãi'),
  (14, 'Laptop ASUS Vivobook', 'Máy tính', 15990000, NULL, 4.8, 64, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600', 'Laptop phục vụ học tập, văn phòng và giải trí.', 'Nổi bật'),
  (15, 'MacBook Air', 'Máy tính', 24990000, NULL, 4.9, 91, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600', 'Laptop mỏng nhẹ, hiệu năng mạnh mẽ.', 'Bán chạy'),
  (16, 'Màn hình máy tính 27 inch', 'Máy tính', 4290000, NULL, 4.7, 38, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600', 'Màn hình rộng, hình ảnh sắc nét phục vụ công việc.', 'Mới'),
  (17, 'Ổ cứng SSD 1TB', 'Máy tính', 2190000, NULL, 4.8, 52, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600', 'Ổ cứng SSD tốc độ cao, dung lượng 1TB.', 'Ưu đãi'),
  (18, 'Máy tính bảng Samsung Galaxy Tab', 'Máy tính', 8990000, NULL, 4.7, 42, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600', 'Máy tính bảng phục vụ học tập và giải trí.', 'Mới')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  category = VALUES(category),
  price = VALUES(price),
  rating = VALUES(rating),
  reviews = VALUES(reviews),
  image = VALUES(image),
  description = VALUES(description),
  tag = VALUES(tag);
