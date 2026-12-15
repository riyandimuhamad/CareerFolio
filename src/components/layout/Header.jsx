import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Briefcase, Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const LINKS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/catalog', label: 'Katalog Template' },
  { to: '/#cara-pesan', label: 'Cara Pesan' },
  { to: '/#harga', label: 'Harga' },
  { to: '/#faq', label: 'FAQ' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [lastPath, setLastPath] = useState(location.pathname + location.hash);

  // Tutup menu saat pindah halaman.
  if (lastPath !== location.pathname + location.hash) {
    setLastPath(location.pathname + location.hash);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = ({ isActive }, l) =>
    cn(
      'text-sm font-semibold transition-colors',
      isActive && !l.to.includes('#') ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-[background-color,box-shadow,padding] duration-300',
        scrolled || open ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/70 py-3' : 'bg-white/0 border-b border-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <Link to="/" className="flex items-center gap-2 text-gray-900">
            <span className="bg-gray-900 p-1.5 rounded-lg">
              <Briefcase className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="font-extrabold text-xl tracking-tight">CareerFolio.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={(s) => linkClass(s, l)}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/catalog"
            className="hidden md:inline-flex items-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Buat Portofolio
          </Link>

          <button
            type="button"
            className="md:hidden p-2 text-gray-700 hover:text-gray-900 bg-gray-100 rounded-lg"
            aria-expanded={open}
            aria-controls="menu-ponsel"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <nav id="menu-ponsel" className="md:hidden pt-3 pb-4 border-t border-gray-200 mt-3" aria-label="Navigasi ponsel">
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className="block py-3 text-base font-semibold text-gray-800">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/catalog" className="mt-2 flex justify-center rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white">
              Buat Portofolio
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
