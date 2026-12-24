import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import SearchOverlay from './SearchOverlay';
import QuickViewModal from './QuickViewModal';
import Toast from './Toast';
import FloatingWhatsApp from './FloatingWhatsApp';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2A1719]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <Toast />
      <FloatingWhatsApp />
    </div>
  );
}
