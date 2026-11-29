import { getProducts } from '../lib/db';
import ProductBrowser from '../components/ProductBrowser';
import { connection } from 'next/server';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  await connection();
  let products = [];
  let dbError = false;
  try { products = await getProducts(); } catch (error) { console.error('Cannot load products from database:', error.message); dbError = true; }
  return <>
    {dbError && <div className="max-w-7xl mx-auto mt-5 px-4"><div className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 p-4 text-sm">Chưa kết nối được cơ sở dữ liệu. Kiểm tra các biến môi trường DB_* trên máy chủ.</div></div>}
    <ProductBrowser products={products}/>
  </>;
}
