'use client';
import { ShoppingCart } from 'lucide-react';
import { useCart } from './CartProvider';
export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  return <button onClick={() => addToCart(product)} className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700"><ShoppingCart size={18}/> Thêm vào giỏ hàng</button>;
}
