import { NextResponse } from 'next/server';
export async function POST(request) {
  const backend = process.env.BACKEND_URL;
  if (!backend) return NextResponse.json({ success: false, message: 'Chưa cấu hình BACKEND_URL.' }, { status: 503 });
  try {
    const payload = await request.json();
    const response = await fetch(`${backend.replace(/\/$/, '')}/api/orders`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), cache: 'no-store',
    });
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Order proxy error:', error);
    return NextResponse.json({ success: false, message: 'Không thể kết nối dịch vụ đặt hàng.' }, { status: 502 });
  }
}
