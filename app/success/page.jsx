'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { formatVND } from '../../lib/format';
export default function SuccessPage() {
  const [order, setOrder] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { setOrder(JSON.parse(localStorage.getItem('shopeasy-last-order') || 'null')); } catch { setOrder(null); } setReady(true); }, []);
  if (!ready) return <main className="py-20 text-center">Đang tải...</main>;
  if (!order) return <main className="py-20 text-center"><p>Không tìm thấy thông tin đơn hàng.</p><Link href="/" className="text-blue-600">Về trang chủ</Link></main>;
  return <main className="max-w-xl mx-auto px-4 py-20"><div className="bg-white border rounded-2xl p-8 text-center"><CheckCircle2 size={65} className="mx-auto text-emerald-500"/><h1 className="text-3xl font-black mt-5">Đặt hàng thành công!</h1><p className="text-slate-500 mt-2">Cảm ơn bạn đã mua sắm tại ShopEasy.</p><div className="bg-slate-50 rounded-xl p-5 text-left mt-8 space-y-3"><p>Mã đơn hàng: <strong className="text-blue-600 ml-2">{order.order_code}</strong></p><p>Người nhận: <strong>{order.customer_name}</strong></p><p>Số điện thoại: <strong>{order.phone}</strong></p><p>Địa chỉ: <strong>{order.address}</strong></p><p>Thanh toán: <strong>{order.payment_method}</strong></p><div className="border-t pt-3 flex justify-between"><span>Tổng tiền</span><strong className="text-blue-600">{formatVND(order.total_amount)}</strong></div></div><Link href="/" onClick={() => localStorage.removeItem('shopeasy-last-order')} className="block bg-blue-600 text-white font-bold py-3 rounded-xl mt-6">Tiếp tục mua sắm</Link></div></main>;
}
