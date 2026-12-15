import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Landing from './pages/Landing';

const Catalog = lazy(() => import('./pages/Catalog'));
const Preview = lazy(() => import('./pages/Preview'));
const Order = lazy(() => import('./pages/Order'));
const Success = lazy(() => import('./pages/Success'));
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" role="status">
      <span className="h-6 w-6 rounded-full border-2 border-gray-300 border-t-gray-900 animate-spin" />
      <span className="sr-only">Memuat halaman…</span>
    </div>
  );
}

function App() {
  const { pathname } = useLocation();
  // Preview dan admin punya kepala halaman sendiri.
  const bare = pathname.startsWith('/preview/') || pathname.startsWith('/admin');

  return (
    <AuthProvider>
      <ScrollToTop />
      <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gray-900 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">
        Lewati ke konten
      </a>
      <div className="flex flex-col min-h-screen">
        {!bare && <Header />}
        <main id="konten" tabIndex={-1} className="flex-grow outline-none">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/preview/:id" element={<Preview />} />
              <Route path="/order" element={<Order />} />
              <Route path="/order/success" element={<Success />} />
              <Route path="/privasi" element={<Legal page="privasi" />} />
              <Route path="/syarat" element={<Legal page="syarat" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin/*" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        {!bare && <Footer />}
      </div>
    </AuthProvider>
  );
}

export default App;
