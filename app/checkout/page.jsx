'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../../components/CartProvider';
import { formatVND } from '../../lib/format';
export default function CheckoutPage() {
  const { cart, total, clearCart, ready } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ customer_name: '', phone: '', email: '', address: '', payment_method: 'Thanh toán khi nhận hàng' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError('');
    if (!cart.length) return setError('Giỏ hàng đang trống.');
    if (!/^[0-9]{10,11}$/.test(form.phone)) return setError('Số điện thoại phải có 10–11 chữ số.');
    setSubmitting(true);
    try {
      const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, items: cart.map((item) => ({ product_id: item.id, quantity: item.quantity })) }) });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Không thể tạo đơn hàng.');
      localStorage.setItem('shopeasy-last-order', JSON.stringify({ ...data.order, customer_name: form.customer_name, phone: form.phone, email: form.email, address: form.address, payment_method: form.payment_method }));
      clearCart(); router.push('/success');
    } catch (err) { setError(err.message); } finally { setSubmitting(false); }
  }
  if (!ready) return <main className="max-w-3xl mx-auto px-4 py-12">Đang tải...</main>;
  if (!cart.length) return <div className="text-center py-24"><h2 className="text-2xl font-bold">Bạn chưa có sản phẩm để thanh toán.</h2><Link href="/" className="text-blue-600 mt-4 inline-block">Quay lại mua sắm</Link></div>;
  return <main className="max-w-3xl mx-auto px-4 py-12"><div className="bg-white rounded-2xl border p-6 sm:p-8"><h1 className="text-2xl font-black mb-6">Thông tin giao hàng</h1><form onSubmit={submit} className="space-y-5">
    <div><label className="block text-sm font-semibold mb-2">Họ và tên *</label><input name="customer_name" value={form.customer_name} onChange={change} required minLength={2} className="w-full border rounded-xl p-3" placeholder="Nguyễn Văn A"/></div>
    <div><label className="block text-sm font-semibold mb-2">Số điện thoại *</label><input name="phone" value={form.phone} onChange={change} required className="w-full border rounded-xl p-3" placeholder="0912345678"/></div>
    <div><label className="block text-sm font-semibold mb-2">Email *</label><input name="email" type="email" value={form.email} onChange={change} required className="w-full border rounded-xl p-3" placeholder="example@email.com"/></div>
    <div><label className="block text-sm font-semibold mb-2">Địa chỉ nhận hàng *</label><textarea name="address" value={form.address} onChange={change} required rows={3} className="w-full border rounded-xl p-3" placeholder="Nhập địa chỉ nhận hàng"/></div>
    <div><label className="block text-sm font-semibold mb-3">Phương thức thanh toán</label>{['Thanh toán khi nhận hàng','Chuyển khoản ngân hàng'].map((method) => <label key={method} className="flex gap-3 items-center border rounded-xl p-4 mb-3 cursor-pointer"><input type="radio" name="payment_method" value={method} checked={form.payment_method === method} onChange={change}/>{method}</label>)}</div>
    {error && <p className="text-red-600 text-sm">{error}</p>}
    <div className="border-t pt-5"><div className="flex justify-between font-bold mb-5"><span>Tạm tính giỏ hàng</span><span className="text-blue-600 text-xl">{formatVND(total)}</span></div><button disabled={submitting} className="w-full bg-blue-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl">{submitting ? 'Đang xử lý...' : 'Xác nhận đặt hàng'}</button></div>
  </form></div></main>;
}
