import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Download, FileText, LogOut, RefreshCw, Search, Settings, ShoppingCart } from 'lucide-react';
import SEO from '../components/common/SEO';
import OrderDetail from '../components/admin/OrderDetail';
import NotifySettings from '../components/admin/NotifySettings';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { CATEGORIES, ORDER_STATUSES, categoryById, formatRupiah, statusById } from '../data/catalog';
import { TEMPLATES } from '../data/templates';
import { cn } from '../lib/utils';

const TONES = {
  blue: 'bg-blue-50 text-blue-900 ring-blue-200',
  amber: 'bg-amber-50 text-amber-900 ring-amber-200',
  violet: 'bg-violet-50 text-violet-900 ring-violet-200',
  green: 'bg-green-50 text-green-900 ring-green-200',
  gray: 'bg-gray-100 text-gray-800 ring-gray-200',
};

function StatusBadge({ id }) {
  const s = statusById(id) || { label: id, tone: 'gray' };
  return <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1', TONES[s.tone])}>{s.label}</span>;
}

function Stat({ label, value, sub }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-600">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-gray-600">{sub}</p>}
    </div>
  );
}

function Bars({ rows, format = (v) => v }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1 flex justify-between gap-3 text-sm">
            <span className="truncate text-gray-800">{r.label}</span>
            <span className="font-semibold tabular-nums text-gray-900">{format(r.value)}{r.note ? <span className="ml-1 font-normal text-gray-600">{r.note}</span> : null}</span>
          </div>
          <div className="h-2 rounded-full bg-gray-100">
            <div className="h-2 rounded-full bg-gray-900" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Columns({ series, valueKey, format }) {
  const [asTable, setAsTable] = useState(false);
  const max = Math.max(1, ...series.map((s) => s[valueKey]));
  const label = (d) => new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  return (
    <div>
      <div className="mb-3 flex justify-end">
        <button type="button" onClick={() => setAsTable((v) => !v)} className="text-xs font-semibold text-gray-700 underline">
          {asTable ? 'Lihat grafik' : 'Lihat tabel'}
        </button>
      </div>
      {asTable ? (
        <div className="max-h-64 overflow-y-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-gray-600"><th className="py-1 font-medium">Tanggal</th><th className="py-1 text-right font-medium">Nilai</th></tr></thead>
            <tbody>{series.map((s) => <tr key={s.date} className="border-t border-gray-100"><td className="py-1">{label(s.date)}</td><td className="py-1 text-right tabular-nums">{format(s[valueKey])}</td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <div className="flex h-40 items-end gap-[2px]" role="img" aria-label="Grafik harian; buka tampilan tabel untuk angka per tanggal">
          {series.map((s) => (
            <div key={s.date} className="group relative flex h-full flex-1 items-end justify-center">
              <div className="w-full max-w-[24px] rounded-t bg-gray-900 transition-opacity group-hover:opacity-80" style={{ height: `${(s[valueKey] / max) * 100}%`, minHeight: s[valueKey] ? 3 : 0 }} />
              <div className="pointer-events-none absolute bottom-full mb-2 hidden whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs text-white group-hover:block">
                {label(s.date)}: {format(s[valueKey])}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: 'ringkasan', label: 'Ringkasan', icon: Activity },
  { id: 'pesanan', label: 'Pesanan', icon: ShoppingCart },
  { id: 'template', label: 'Template', icon: FileText },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

const Dashboard = () => {
  const { logout, storage, expire } = useAuth();
  const [tab, setTab] = useState('ringkasan');
  const [days, setDays] = useState(30);
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [openId, setOpenId] = useState(null);

  const onError = useCallback((err) => {
    if (err.status === 401) expire();
    else setError(err.message);
  }, [expire]);

  const load = useCallback(() => {
    api.admin.orders().then((r) => setOrders(r.orders)).catch(onError);
    api.admin.stats(days).then(setStats).catch(onError);
  }, [days, onError]);

  useEffect(() => {
    load();
  }, [load]);
  const refresh = () => {
    setError('');
    load();
  };

  const filtered = useMemo(() => {
    if (!orders) return [];
    const needle = q.trim().toLowerCase();
    return orders.filter((o) =>
      (!statusFilter || o.status === statusFilter) &&
      (!categoryFilter || o.category === categoryFilter) &&
      (!needle || [o.code, o.name, o.phone, o.email, o.university, o.major, o.template_name].join(' ').toLowerCase().includes(needle))
    );
  }, [orders, q, statusFilter, categoryFilter]);

  const openOrder = orders?.find((o) => o.id === openId);
  const pct = (a, b) => (b ? `${Math.round((a / b) * 1000) / 10}%` : '—');

  const templateRows = useMemo(() => {
    const per = stats?.perTemplate || {};
    return TEMPLATES.map((t) => ({ t, views: per[t.id]?.views || 0, orders: per[t.id]?.orders || 0 })).sort((a, b) => b.orders - a.orders || b.views - a.views);
  }, [stats]);

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      <SEO title="Admin | CareerFolio" noindex />
      <aside className="border-b border-gray-200 bg-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between p-5 md:block">
          <Link to="/" className="text-lg font-extrabold tracking-tight text-gray-900">CareerFolio<span className="text-gray-500">/admin</span></Link>
          <button type="button" onClick={logout} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 md:hidden">
            <LogOut className="h-4 w-4" aria-hidden="true" /> Keluar
          </button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:px-3" aria-label="Menu admin">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}
              className={cn('flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold', tab === id ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100')}>
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </button>
          ))}
        </nav>
        <div className="hidden p-5 md:absolute md:bottom-0 md:block md:w-60">
          {storage === 'memori' && <p className="mb-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-900">Mode lokal: data di memori, hilang saat server dimatikan.</p>}
          <button type="button" onClick={logout} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900">
            <LogOut className="h-4 w-4" aria-hidden="true" /> Keluar
          </button>
        </div>
      </aside>

      <div className="flex-1 p-5 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold text-gray-900">{TABS.find((t) => t.id === tab).label}</h1>
          <div className="flex flex-wrap items-center gap-2">
            {(tab === 'ringkasan' || tab === 'template') && (
              <div className="inline-flex rounded-lg border border-gray-300 bg-white p-0.5" role="group" aria-label="Rentang waktu">
                {[7, 30, 90, 365].map((d) => (
                  <button key={d} type="button" onClick={() => setDays(d)} aria-pressed={days === d}
                    className={cn('rounded-md px-3 py-1.5 text-sm font-semibold', days === d ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100')}>
                    {d === 365 ? '1 thn' : `${d} hari`}
                  </button>
                ))}
              </div>
            )}
            <button type="button" onClick={refresh} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-800 hover:border-gray-900">
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Muat ulang
            </button>
            <a href={api.admin.exportUrl} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-800 hover:border-gray-900">
              <Download className="h-4 w-4" aria-hidden="true" /> Ekspor CSV
            </a>
          </div>
        </div>

        {error && <p role="alert" className="mb-6 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}

        {tab === 'ringkasan' && (
          !stats ? <p className="text-gray-600">Memuat…</p> : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label={`Pesanan (${days} hari)`} value={stats.totals.orders} sub={`Rata-rata ${formatRupiah(stats.totals.avgOrder)}`} />
                <Stat label={`Pemasukan tercatat (${days} hari)`} value={formatRupiah(stats.totals.revenue)} />
                <Stat label="Belum bayar" value={stats.totals.unpaidCount} sub={`Nilai ${formatRupiah(stats.totals.unpaidValue)}`} />
                <Stat label="Sedang dikerjakan" value={stats.totals.inProgress} sub={stats.totals.followUpDue ? `${stats.totals.followUpDue} tindak lanjut jatuh tempo` : 'Tidak ada tindak lanjut tertunda'} />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <section className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="mb-4 font-bold text-gray-900">Corong pesanan</h2>
                  <Bars rows={[
                    { label: 'Buka halaman depan', value: stats.funnel.landing },
                    { label: 'Buka katalog', value: stats.funnel.catalog },
                    { label: 'Lihat preview', value: stats.funnel.preview },
                    { label: 'Buka form pesanan', value: stats.funnel.orderForm, note: pct(stats.funnel.orderForm, stats.funnel.preview) },
                    { label: 'Kirim pesanan', value: stats.funnel.orders, note: pct(stats.funnel.orders, stats.funnel.orderForm) },
                    { label: 'Membayar', value: stats.funnel.paid, note: pct(stats.funnel.paid, stats.funnel.orders) },
                  ]} />
                  <p className="mt-4 text-xs text-gray-600">Kunjungan dihitung tanpa cookie; pengunjung yang menyalakan Do Not Track tidak tercatat.</p>
                </section>
                <section className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="mb-4 font-bold text-gray-900">Pesanan per hari</h2>
                  <Columns series={stats.series} valueKey="orders" format={(v) => `${v} pesanan`} />
                  <h2 className="mb-4 mt-8 font-bold text-gray-900">Pemasukan per hari</h2>
                  <Columns series={stats.series} valueKey="revenue" format={formatRupiah} />
                </section>
                <section className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="mb-4 font-bold text-gray-900">Pesanan per rumpun</h2>
                  {Object.keys(stats.perCategory).length === 0 ? <p className="text-sm text-gray-600">Belum ada pesanan di rentang ini.</p> : (
                    <Bars rows={Object.entries(stats.perCategory).map(([id, v]) => ({ label: categoryById(id)?.name || id, value: v })).sort((a, b) => b.value - a.value)} />
                  )}
                </section>
                <section className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="mb-4 font-bold text-gray-900">Template paling dilihat</h2>
                  {templateRows.every((r) => !r.views) ? <p className="text-sm text-gray-600">Belum ada kunjungan preview di rentang ini.</p> : (
                    <Bars rows={templateRows.filter((r) => r.views).sort((a, b) => b.views - a.views).slice(0, 8).map((r) => ({ label: r.t.name, value: r.views }))} format={(v) => `${v}×`} />
                  )}
                </section>
              </div>
            </div>
          )
        )}

        {tab === 'pesanan' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <label className="relative min-w-[16rem] flex-1">
                <span className="sr-only">Cari pesanan</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden="true" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama, kode, nomor, kampus…" className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm" />
              </label>
              <label>
                <span className="sr-only">Filter status</span>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
                  <option value="">Semua status</option>
                  {ORDER_STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </label>
              <label>
                <span className="sr-only">Filter rumpun</span>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
                  <option value="">Semua rumpun</option>
                  {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Kode</th>
                    <th className="px-4 py-3 font-semibold">Pemesan</th>
                    <th className="px-4 py-3 font-semibold">Template · Paket</th>
                    <th className="px-4 py-3 font-semibold">Masuk</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 text-right font-semibold">Bayar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders === null && <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-600">Memuat…</td></tr>}
                  {orders && filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-600">{orders.length ? 'Tidak ada pesanan yang cocok.' : 'Belum ada pesanan masuk.'}</td></tr>}
                  {filtered.map((o) => (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs">
                        <button type="button" onClick={() => setOpenId(o.id)} className="font-semibold text-gray-900 underline-offset-2 hover:underline">{o.code}</button>
                      </td>
                      <td className="px-4 py-3"><div className="font-semibold text-gray-900">{o.name}</div><div className="text-xs text-gray-600">{o.major} · {o.university}</div></td>
                      <td className="px-4 py-3"><div className="text-gray-900">{o.template_name}</div><div className="text-xs text-gray-600">{o.package_name}</div></td>
                      <td className="whitespace-nowrap px-4 py-3 text-gray-700">{new Date(o.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td className="px-4 py-3"><StatusBadge id={o.status} /></td>
                      <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                        <span className={o.paid_amount >= o.price ? 'font-semibold text-green-800' : 'text-gray-900'}>{formatRupiah(o.paid_amount)}</span>
                        <span className="text-gray-600"> / {formatRupiah(o.price)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'template' && (
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Template</th>
                  <th className="px-4 py-3 font-semibold">Rumpun</th>
                  <th className="px-4 py-3 text-right font-semibold">Dilihat</th>
                  <th className="px-4 py-3 text-right font-semibold">Dipesan</th>
                  <th className="px-4 py-3 text-right font-semibold">Konversi</th>
                  <th className="px-4 py-3"><span className="sr-only">Aksi</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {templateRows.map(({ t, views, orders: n }) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3"><div className="font-semibold text-gray-900">{t.name}</div><div className="text-xs text-gray-600">{t.major}</div></td>
                    <td className="px-4 py-3 text-gray-700">{categoryById(t.category)?.short}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{views}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{n}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{pct(n, views)}</td>
                    <td className="px-4 py-3 text-right"><Link to={`/preview/${t.id}`} className="text-sm font-semibold text-gray-900 underline">Preview</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-gray-100 px-4 py-3 text-xs text-gray-600">Isi contoh template diubah di <code>src/data/templates/</code>, lalu deploy ulang.</p>
          </div>
        )}

        {tab === 'pengaturan' && <NotifySettings onError={onError} />}
      </div>

      {openOrder && (
        <OrderDetail
          key={openOrder.id}
          order={openOrder}
          onClose={() => setOpenId(null)}
          onSaved={(saved) => setOrders((list) => list.map((o) => (o.id === saved.id ? saved : o)))}
          onDeleted={(id) => { setOrders((list) => list.filter((o) => o.id !== id)); setOpenId(null); }}
        />
      )}
    </div>
  );
};

export default Dashboard;
