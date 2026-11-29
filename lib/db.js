import mysql from 'mysql2/promise';

let pool;

export function getDb() {
  if (!pool) {
    const required = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
    const missing = required.filter((key) => !process.env[key]);
    if (missing.length) {
      throw new Error(`Missing database environment variables: ${missing.join(', ')}`);
    }
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return pool;
}

export async function getProducts() {
  const db = getDb();
  const [rows] = await db.execute('SELECT * FROM products ORDER BY id ASC');
  return rows.map((row) => ({
    ...row,
    id: Number(row.id),
    price: Number(row.price),
    rating: Number(row.rating ?? 0),
    reviews: Number(row.reviews ?? 0),
    image: row.image || row.image_url || '',
    description: row.description || '',
    category: row.category || 'Khác',
    tag: row.tag || 'Sản phẩm',
  }));
}

export async function getProductById(id) {
  const db = getDb();
  const [rows] = await db.execute('SELECT * FROM products WHERE id = ? LIMIT 1', [id]);
  if (!rows.length) return null;
  const row = rows[0];
  return {
    ...row,
    id: Number(row.id),
    price: Number(row.price),
    rating: Number(row.rating ?? 0),
    reviews: Number(row.reviews ?? 0),
    image: row.image || row.image_url || '',
    description: row.description || '',
    category: row.category || 'Khác',
    tag: row.tag || 'Sản phẩm',
  };
}
