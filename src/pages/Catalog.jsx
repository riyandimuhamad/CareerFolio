import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import SEO from '../components/common/SEO';
import TemplateThumb from '../components/catalog/TemplateThumb';
import { CATEGORIES, categoryById } from '../data/catalog';
import { TEMPLATES } from '../data/templates';
import { track } from '../lib/track';
import { cn } from '../lib/utils';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const Catalog = () => {
  const [params, setParams] = useSearchParams();
  const active = categoryById(params.get('rumpun') || '') ? params.get('rumpun') : '';
  const q = params.get('q') || '';
  const paket = params.get('paket');

  useEffect(() => {
    track('catalog');
  }, []);

  const update = (next) => {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) (v ? p.set(k, v) : p.delete(k));
    setParams(p, { replace: true });
  };

  const list = useMemo(() => {
    const needle = norm(q.trim());
    return TEMPLATES.filter((t) =>
      (!active || t.category === active) &&
      (!needle || norm([t.name, t.major, t.desc, categoryById(t.category)?.name].join(' ')).includes(needle))
    );
  }, [active, q]);

  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c.id, TEMPLATES.filter((t) => t.category === c.id).length])), []);

  return (
    <div className="bg-gray-50 min-h-screen py-14">
      <SEO title="Katalog Template Portofolio per Jurusan | CareerFolio" description={`${TEMPLATES.length} template portofolio untuk mahasiswa dan fresh graduate, dikelompokkan per rumpun jurusan.`} path="/catalog" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Katalog template</h1>
          <p className="mt-4 text-lg text-gray-700">
            {TEMPLATES.length} template yang isinya ditulis dengan bahasa tiap jurusan: logbook klinis untuk kesehatan, lembar spesifikasi untuk teknik, indeks karya untuk desain, dan seterusnya. Cari jurusanmu, buka preview-nya, lalu pesan.
          </p>
        </header>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative w-full lg:max-w-sm">
            <span className="sr-only">Cari jurusan atau template</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Cari jurusan, mis. farmasi, sipil, DKV…"
              className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/15"
            />
          </label>
          {paket && <p className="text-sm text-gray-700">Paket dipilih: <strong>{paket.replace('-', ' ')}</strong>. Pilih templatenya di bawah.</p>}
        </div>

        <nav className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Rumpun jurusan">
          <button type="button" onClick={() => update({ rumpun: '' })} aria-pressed={!active}
            className={cn('shrink-0 rounded-full px-4 py-2 text-sm font-semibold', !active ? 'bg-gray-900 text-white' : 'border border-gray-300 bg-white text-gray-800 hover:border-gray-900')}>
            Semua <span className="opacity-70">{TEMPLATES.length}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" onClick={() => update({ rumpun: c.id })} aria-pressed={active === c.id}
              className={cn('shrink-0 rounded-full px-4 py-2 text-sm font-semibold', active === c.id ? 'bg-gray-900 text-white' : 'border border-gray-300 bg-white text-gray-800 hover:border-gray-900')}>
              {c.short} <span className="opacity-70">{counts[c.id]}</span>
            </button>
          ))}
        </nav>

        {active && <p className="mt-4 text-sm text-gray-700">Untuk: {categoryById(active).who}.</p>}

        <p className="sr-only" role="status">{list.length} template ditemukan</p>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <li key={t.id} className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
              <div className="relative border-b border-gray-100">
                <TemplateThumb template={t} />
                <Link to={`/preview/${t.id}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">{t.major}</p>
                <h2 className="mt-1 text-lg font-bold text-gray-900">{t.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-700">{t.desc}</p>
                <div className="mt-5 flex gap-2">
                  <Link to={`/preview/${t.id}`} className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-center text-sm font-semibold text-gray-900 hover:border-gray-900">
                    Preview<span className="sr-only"> {t.name}</span>
                  </Link>
                  <Link to={`/order?template=${t.id}${paket ? `&paket=${paket}` : ''}`} className="flex-1 rounded-lg bg-gray-900 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-gray-800">
                    Pesan<span className="sr-only"> {t.name}</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {list.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg text-gray-800">Belum ada template yang cocok dengan “{q}”.</p>
            <p className="mt-2 text-gray-600">Coba nama jurusan yang lebih umum, atau pesan template terdekat dan tulis jurusanmu di form, isinya kami sesuaikan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
