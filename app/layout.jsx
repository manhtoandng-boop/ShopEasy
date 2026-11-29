import './globals.css';
import { CartProvider } from '../components/CartProvider';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: 'ShopEasy – Mua sắm dễ dàng',
  description: 'ShopEasy – Nền tảng mua sắm sản phẩm công nghệ trực tuyến.',
  language: 'vi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex flex-col bg-slate-50">
        <CartProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
