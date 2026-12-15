import { Link } from 'react-router-dom';
import { Briefcase, Mail, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../../data/catalog';
import { SITE, waLink } from '../../lib/site';

const Footer = () => {
  const wa = waLink('Halo CareerFolio, saya mau bertanya.');
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-900 mb-4">
              <Briefcase className="h-6 w-6 text-tech-blue" aria-hidden="true" />
              <span className="font-bold text-xl tracking-tight">CareerFolio.</span>
            </Link>
            <p className="text-gray-600 text-sm max-w-md mb-6">
              Portofolio online yang disusun sesuai bahasa jurusanmu. Kamu kirim datanya, kami yang merapikan dan menayangkannya.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {wa && (
                <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 hover:border-gray-900">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              )}
              {SITE.email && (
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 hover:border-gray-900">
                  <Mail className="h-4 w-4" aria-hidden="true" /> {SITE.email}
                </a>
              )}
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 mb-4">Rumpun Jurusan</h2>
            <ul className="space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/catalog?rumpun=${c.id}`} className="text-sm text-gray-600 hover:text-gray-900">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 mb-4">Bantuan</h2>
            <ul className="space-y-2.5">
              <li><Link to="/#cara-pesan" className="text-sm text-gray-600 hover:text-gray-900">Cara Pemesanan</Link></li>
              <li><Link to="/#faq" className="text-sm text-gray-600 hover:text-gray-900">Pertanyaan Umum</Link></li>
              <li><Link to="/syarat" className="text-sm text-gray-600 hover:text-gray-900">Syarat & Ketentuan</Link></li>
              <li><Link to="/privasi" className="text-sm text-gray-600 hover:text-gray-900">Kebijakan Privasi</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} CareerFolio oleh {SITE.owner}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
