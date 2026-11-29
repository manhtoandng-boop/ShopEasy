'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Star, ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { useCart } from './CartProvider';
import { formatVND } from '../lib/format';

const CATEGORIES = ['Tất cả', 'Âm thanh', 'Phụ kiện', 'Máy tính'];

export default function ProductBrowser({ products }) {
  const [category, setCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();
  const filtered = useMemo(() => products.filter((p) =>
    (category === 'Tất cả' || p.category === category) &&
    String(p.name).toLowerCase().includes(search.toLowerCase())
  ), [products, category, search]);

  return <>
    <section className="bg-gradient-to-r from-blue-700 to-sky-500 text-white"><div className="max-w-7xl mx-auto px-4 py-20"><div className="max-w-2xl"><span className="bg-white/20 px-4 py-2 rounded-full text-sm">Ưu đãi đặc biệt hôm nay</span><h1 className="text-4xl md:text-6xl font-black mt-6 leading-tight">Công nghệ cho cuộc sống tốt hơn</h1><p className="text-blue-100 mt-5 text-lg">Sản phẩm chính hãng – Giá tốt mỗi ngày. Trải nghiệm mua sắm trực tuyến nhanh chóng và tiện lợi.</p><a href="#products" className="inline-flex items-center gap-2 mt-8 bg-white text-blue-700 font-bold px-6 py-3 rounded-xl">Mua ngay <ArrowRight size={18}/></a></div></div></section>
    <section className="bg-white border-b"><div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 text-center"><div className="flex items-center justify-center gap-3"><Truck className="text-blue-600"/>Giao hàng nhanh chóng</div><div className="flex items-center justify-center gap-3"><ShieldCheck className="text-blue-600"/>Thanh toán an toàn</div><div className="flex items-center justify-center gap-3"><Headphones className="text-blue-600"/>Hỗ trợ khách hàng 24/7</div></div></section>
    <section id="products" className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"><div><h2 className="text-3xl font-black text-slate-900">Sản phẩm nổi bật</h2><p className="text-slate-500 mt-2">Khám phá các sản phẩm công nghệ của ShopEasy</p></div><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm kiếm sản phẩm..." className="border rounded-xl px-4 py-3 w-full sm:max-w-xs"/></div>
      <div className="flex flex-wrap gap-3 mb-8">{CATEGORIES.map((item) => <button key={item} onClick={() => setCategory(item)} className={`px-5 py-2 rounded-full text-sm font-semibold ${category === item ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border hover:bg-slate-100'}`}>{item}</button>)}</div>
      <p className="text-sm text-slate-500 mb-4">{filtered.length} sản phẩm</p>
      {filtered.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{filtered.map((p) => <article key={p.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition"><Link href={`/products/${p.id}`}><div className="relative"><img src={p.image || 'https://placehold.co/600x400?text=ShopEasy'} alt={p.name} className="w-full h-52 object-cover"/><span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded">{p.tag}</span></div></Link><div className="p-4"><p className="text-xs text-slate-500">{p.category}</p><Link href={`/products/${p.id}`} className="font-bold mt-2 block min-h-12 hover:text-blue-600">{p.name}</Link><p className="text-sm text-slate-500 mt-2 line-clamp-2">{p.description}</p><div className="flex items-center gap-1 text-amber-500 mt-3 text-sm"><Star size={15} fill="currentColor"/>{p.rating}<span className="text-slate-400">({p.reviews} đánh giá)</span></div><div className="flex justify-between items-center mt-4 gap-2"><span className="font-black text-blue-600">{formatVND(p.price)}</span><button onClick={() => addToCart(p)} className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-lg" aria-label="Thêm vào giỏ hàng"><ShoppingCart size={18}/></button></div></div></article>)}</div> : <div className="text-center py-16 text-slate-500">Không tìm thấy sản phẩm phù hợp.</div>}
    </section>
  </>;
}
