import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, Suspense, lazy } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppFAB from './components/layout/WhatsAppFAB';
import AutoDetectBanner from './components/AutoDetectBanner/AutoDetectBanner';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import StorePage from './pages/StorePage';
import WholesalePage from './pages/WholesalePage';
import OffersPage from './pages/OffersPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ReviewsPage from './pages/ReviewsPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import BusinessDashboard from './pages/BusinessDashboard';
import TemplatesPage from './pages/TemplatesPage';
const MapTrackingPage = lazy(() => import('./components/MapTracking/MapTrackingPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const isBusinessDash = pathname.startsWith('/business-dashboard');
  const isMapTrack = pathname.startsWith('/map-track');

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      {!isAdmin && !isBusinessDash && !isMapTrack && <Navbar />}
      <main className={`flex-1 ${!isAdmin && !isBusinessDash && !isMapTrack ? 'pt-16 md:pt-18' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/track/:orderId" element={<OrderTrackingPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/wholesale" element={<WholesalePage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="/business-dashboard" element={<BusinessDashboard />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/map-track/:orderId" element={
            <Suspense fallback={
              <div className="flex items-center justify-center h-screen bg-navy-950">
                <div className="text-center">
                  <div className="w-12 h-12 border-3 border-white/10 border-t-green-400 rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-white/40 text-sm">Loading Live Map...</p>
                </div>
              </div>
            }>
              <MapTrackingPage />
            </Suspense>
          } />
        </Routes>
      </main>
      {!isAdmin && !isBusinessDash && !isMapTrack && <Footer />}
      {!isAdmin && !isBusinessDash && !isMapTrack && <WhatsAppFAB />}
      {!isAdmin && !isBusinessDash && !isMapTrack && <AutoDetectBanner />}
    </div>
  );
}
