import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
    <SEO title="Halaman tidak ditemukan | CareerFolio" noindex />
    <p className="text-sm font-semibold uppercase tracking-widest text-gray-600">404</p>
    <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Halaman tidak ditemukan</h1>
    <p className="mt-3 text-gray-700">Tautannya mungkin keliru atau halamannya sudah dipindah.</p>
    <div className="mt-8 flex gap-3">
      <Link to="/" className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-900 hover:border-gray-900">Beranda</Link>
      <Link to="/catalog" className="rounded-lg bg-gray-900 px-5 py-2.5 font-semibold text-white">Katalog template</Link>
    </div>
  </div>
);

export default NotFound;
