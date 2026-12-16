import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import SEO from '../components/common/SEO';
import TemplateCard from '../components/catalog/TemplateCard';
import { CATEGORIES, categoryById } from '../data/catalog';
import { TEMPLATES } from '../data/templates';
import { STYLES, styleById, searchTemplates, suggestTemplates } from '../data/search';
import { track } from '../lib/track';
import { cn } from '../lib/utils';

const PAGE = 24;
const QUICK = ['DKV', 'Farmasi', 'Teknik Sipil', 'Informatika', 'PGSD', 'Akuntansi', 'Psikologi', 'Ilmu Hukum'];
const NUANSA = [
  { id: '', label: 'Semua' },
  { id: 'terang', label: 'Terang' },
  { id: 'gelap', label: 'Gelap' },
];

const chip = (on) =>
  cn('shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
    on ? 'bg-gray-900 text-white' : 'border border-gray-300 bg-white text-gray-800 hover:border-gray-900');

const selectCls = 'rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-gray-900 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/15';

const Catalog = () => {
  const [params, setParams] = useSearchParams();
  const rumpun = categoryById(params.get('rumpun') || '') ? params.get('rumpun') : '';
  const gaya = styleById(params.get('gaya') || '') ? params.get('gaya') : '';
  const nuansa = ['terang', 'gelap'].includes(params.get('nuansa')) ? params.get('nuansa') : '';
  const urut = params.get('urut') === 'az' ? 'az' : '';
  // Teks pencarian disimpan lokal agar ketikan cepat tidak hilang; URL ikut diperbarui.
  const [text, setText] = useState(() => params.get('q') || '');
  const q = useDeferredValue(text);
  const paket = params.get('paket');
  const input = useRef(null);

  useEffect(() => {
    track('catalog');
  }, []);

  // Tekan "/" di mana saja untuk langsung mengetik pencarian.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const update = (next) => {
    if ('q' in next) setText(next.q);
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) (v ? p.set(k, v) : p.delete(k));
    setParams(p, { replace: true });
  };

  const list = useMemo(() => searchTemplates({ q, rumpun, gaya, nuansa, urut }), [q, rumpun, gaya, nuansa, urut]);
  const suggestions = useMemo(() => (list.length ? [] : suggestTemplates(q)), [list.length, q]);

  // Hitungan per rumpun mengikuti filter lain (kata kunci, gaya, latar) agar angkanya jujur.
  const counts = useMemo(() => {
    const base = searchTemplates({ q, gaya, nuansa });
    const c = Object.fromEntries(CATEGORIES.map((x) => [x.id, 0]));
    for (const t of base) c[t.category] += 1;
    return { all: base.length, ...c };
  }, [q, gaya, nuansa]);

  // Jumlah kartu yang tampil; kembali ke awal setiap filter berubah.
  const filterKey = [q, rumpun, gaya, nuansa, urut].join('|');
  const [shown, setShown] = useState({ key: filterKey, n: PAGE });
  const limit = shown.key === filterKey ? shown.n : PAGE;
  const visible = list.slice(0, limit);

  const active = [
    q && { key: 'q', label: `“${q}”` },
    rumpun && { key: 'rumpun', label: categoryById(rumpun).short },
    gaya && { key: 'gaya', label: `Gaya ${styleById(gaya).name}` },
    nuansa && { key: 'nuansa', label: `Latar ${nuansa}` },
  ].filter(Boolean);
  const clearAll = () => update({ q: '', rumpun: '', gaya: '', nuansa: '', urut: '' });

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

        {/* Pencarian */}
        <div className="mt-10">
          <label className="relative block w-full lg:max-w-xl">
            <span className="sr-only">Cari jurusan atau template</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" aria-hidden="true" />
            <input
              ref={input}
              type="search"
              value={text}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Cari jurusan, mis. farmasi atau DKV"
              enterKeyHint="search"
              className="w-full rounded-xl border border-gray-300 bg-white py-3.5 pl-12 pr-12 text-base text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/15 [&::-webkit-search-cancel-button]:hidden"
            />
            {text ? (
              <button type="button" onClick={() => { update({ q: '' }); input.current?.focus(); }} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900" aria-label="Hapus kata pencarian">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded border border-gray-300 px-1.5 text-xs text-gray-500 sm:block" aria-hidden="true">/</kbd>
            )}
          </label>
          {!text && (
            <p className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2 text-sm text-gray-600">
              <span className="mr-1">Coba:</span>
              {QUICK.map((w) => (
                <button key={w} type="button" onClick={() => update({ q: w })} className="rounded-md px-2 py-1 font-medium text-gray-800 underline decoration-gray-300 underline-offset-4 hover:bg-white hover:decoration-gray-900">
                  {w}
                </button>
              ))}
            </p>
          )}
          {paket && <p className="mt-3 text-sm text-gray-700">Paket dipilih: <strong>{paket.replace('-', ' ')}</strong>. Pilih templatenya di bawah.</p>}
        </div>

        {/* Rumpun */}
        <nav className="mt-8 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Rumpun jurusan">
          <button type="button" onClick={() => update({ rumpun: '' })} aria-pressed={!rumpun} className={chip(!rumpun)}>
            Semua <span className="opacity-70">{counts.all}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" onClick={() => update({ rumpun: c.id })} aria-pressed={rumpun === c.id}
              disabled={!counts[c.id] && rumpun !== c.id}
              className={cn(chip(rumpun === c.id), 'disabled:cursor-not-allowed disabled:opacity-40')}>
              {c.short} <span className="opacity-70">{counts[c.id]}</span>
            </button>
          ))}
        </nav>

        {/* Filter tampilan */}
        <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-4 border-y border-gray-200 py-4">
          <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600">
            Gaya
            <select value={gaya} onChange={(e) => update({ gaya: e.target.value })} className={cn(selectCls, 'min-w-[13rem]')}>
              <option value="">Semua gaya</option>
              {STYLES.map((s) => <option key={s.id} value={s.id}>{s.name}: {s.hint.toLowerCase()}</option>)}
            </select>
          </label>

          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600">Latar</legend>
            <div className="inline-flex rounded-lg border border-gray-300 bg-white p-0.5">
              {NUANSA.map((n) => (
                <button key={n.id || 'semua'} type="button" onClick={() => update({ nuansa: n.id })} aria-pressed={nuansa === n.id}
                  className={cn('rounded-md px-3.5 py-1.5 text-sm font-medium', nuansa === n.id ? 'bg-gray-900 text-white' : 'text-gray-800 hover:bg-gray-100')}>
                  {n.label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600 sm:ml-auto">
            Urutkan
            <select value={urut} onChange={(e) => update({ urut: e.target.value })} className={selectCls}>
              <option value="">{q ? 'Paling cocok' : 'Per rumpun'}</option>
              <option value="az">Nama jurusan A–Z</option>
            </select>
          </label>
        </div>

        {/* Ringkasan hasil */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
          <p className="mr-2 font-semibold text-gray-900" role="status">
            {list.length} template{active.length ? ' ditemukan' : ''}
          </p>
          {active.map((f) => (
            <button key={f.key} type="button" onClick={() => update({ [f.key]: '' })}
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-200 py-1 pl-3 pr-2 text-gray-800 hover:bg-gray-300"
              aria-label={`Hapus filter ${f.label}`}>
              {f.label} <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
          {active.length > 1 && (
            <button type="button" onClick={clearAll} className="ml-1 font-semibold text-gray-900 underline underline-offset-4">Hapus semua</button>
          )}
        </div>
        {rumpun && !q && <p className="mt-2 text-sm text-gray-600">Untuk: {categoryById(rumpun).who}.</p>}

        <ul id="hasil" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t) => (
            <li key={t.id}><TemplateCard template={t} paket={paket} /></li>
          ))}
        </ul>

        {list.length > limit && (
          <div className="mt-10 flex flex-col items-center gap-2">
            <button type="button" onClick={() => setShown({ key: filterKey, n: limit + PAGE })}
              className="rounded-xl border border-gray-900 bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-900 hover:text-white">
              Tampilkan {Math.min(PAGE, list.length - limit)} template lagi
            </button>
            <p className="text-xs text-gray-600">Menampilkan {limit} dari {list.length}</p>
          </div>
        )}

        {list.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
            <p className="text-lg font-semibold text-gray-900">Belum ada template yang cocok{q ? ` dengan “${q}”` : ''}.</p>
            <p className="mx-auto mt-2 max-w-xl text-gray-700">
              Coba nama jurusan yang lebih umum atau longgarkan filter. Jurusanmu tetap tidak ada? Pesan template terdekat dan tulis jurusanmu di form; isinya kami sesuaikan.
            </p>
            {active.length > 0 && (
              <button type="button" onClick={clearAll} className="mt-5 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800">Hapus semua filter</button>
            )}
            {suggestions.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-semibold text-gray-700">Mungkin maksudmu:</p>
                <ul className="mt-3 flex flex-wrap justify-center gap-2">
                  {suggestions.map((t) => (
                    <li key={t.id}>
                      <Link to={`/preview/${t.id}`} className="inline-block rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-900 hover:border-gray-900">{t.major}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
