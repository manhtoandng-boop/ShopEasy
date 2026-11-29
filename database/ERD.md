
# ShopEasy – Entity Relationship Diagram (ERD)

## 1. Database Overview

Database: `shopeasy_db`  
DBMS: MySQL 8.4  
Storage Engine: InnoDB  
Character Set: utf8mb4

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    PRODUCTS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|{ ORDER_ITEMS : includes
    ORDERS ||--o| PAYMENTS : has

    PRODUCTS {
        int_unsigned id PK
        varchar name
        varchar category
        decimal price
        int_unsigned stock
        decimal rating
        int_unsigned reviews
        text image
        text description
        varchar tag
    }

    ORDERS {
        bigint_unsigned id PK
        varchar order_code UK
        varchar customer_name
        varchar phone
        varchar email
        varchar address
        decimal total_amount
        varchar payment_method
        varchar status
        timestamp created_at
        timestamp updated_at
    }

    ORDER_ITEMS {
        bigint_unsigned id PK
        bigint_unsigned order_id FK
        int_unsigned product_id FK
        varchar product_name
        decimal price
        int_unsigned quantity
    }

    PAYMENTS {
        bigint_unsigned id PK
        bigint_unsigned order_id FK, UK
        decimal amount
        varchar payment_method
        varchar payment_status
        timestamp created_at
    }
```

## 3. Relationship Description

| Relationship | Cardinality | Description |
|---|---|---|
| PRODUCTS – ORDER_ITEMS | 1:N | Một sản phẩm có thể xuất hiện trong nhiều chi tiết đơn hàng |
| ORDERS – ORDER_ITEMS | 1:N | Một đơn hàng có ít nhất một chi tiết sản phẩm |
| ORDERS – PAYMENTS | 1:0..1 | Một đơn hàng có tối đa một bản ghi thanh toán |

## 4. Primary Keys and Foreign Keys

- `products.id`: Primary Key.
- `orders.id`: Primary Key.
- `order_items.id`: Primary Key.
- `payments.id`: Primary Key.
- `order_items.order_id`: Foreign Key references `orders.id`.
- `order_items.product_id`: Foreign Key references `products.id`.
- `payments.order_id`: Foreign Key references `orders.id`, also UNIQUE.

## 5. Referential Integrity

All foreign keys use:
- ON UPDATE CASCADE
- ON DELETE RESTRICT

This ensures that referenced records cannot be deleted while dependent records still exist.
