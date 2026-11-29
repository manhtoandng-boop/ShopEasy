import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductById } from '../../../lib/db';
import { formatVND } from '../../../lib/format';
import AddToCartButton from '../../../components/AddToCartButton';

export const dynamic = 'force-dynamic';
export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  let product;
  try { product = await getProductById(Number(id)); } catch (error) { console.error(error); throw new Error('Không thể tải dữ liệu sản phẩm từ database.'); }
  if (!product) notFound();
  return <main className="max-w-6xl mx-auto px-4 py-12"><Link href="/" className="text-blue-600">← Quay lại cửa hàng</Link><div className="grid md:grid-cols-2 gap-10 mt-6 bg-white border rounded-2xl p-6"><img src={product.image || 'https://placehold.co/800x600?text=ShopEasy'} alt={product.name} className="w-full rounded-xl object-cover max-h-[520px]"/><div><p className="text-sm text-slate-500">{product.category}</p><h1 className="text-3xl font-black mt-2">{product.name}</h1><p className="text-2xl font-black text-blue-600 mt-6">{formatVND(product.price)}</p><p className="mt-5 text-slate-600">{product.description}</p><p className="mt-4 text-sm">Tồn kho: {product.stock ?? 'Liên hệ'}</p><div className="mt-8"><AddToCartButton product={product}/></div></div></div></main>;
}
