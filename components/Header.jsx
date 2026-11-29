'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from './CartProvider';

export default function Header() {
  const { itemCount } = useCart();
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-blue-600 text-white text-center py-2 text-xs">Miễn phí vận chuyển cho đơn hàng từ 500.000đ!</div>
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-black text-blue-600">ShopEasy</Link>
        <nav className="flex items-center gap-5 text-sm font-semibold">
          <Link href="/" className="hover:text-blue-600">Trang chủ</Link>
          <Link href="/about" className="hover:text-blue-600">Giới thiệu</Link>
        </nav>
        <Link href="/cart" className="relative flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
          <ShoppingCart size={20} /><span className="hidden sm:inline">Giỏ hàng</span>
          {itemCount > 0 && <span className="bg-blue-600 text-white rounded-full px-2 text-xs">{itemCount}</span>}
        </Link>
      </div>
    </header>
  );
}
