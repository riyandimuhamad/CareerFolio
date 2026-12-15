import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Trash2, X } from 'lucide-react';
import { ORDER_STATUSES, categoryById, formatRupiah } from '../../data/catalog';
import { CATEGORY_FIELDS } from '../../data/orderFields';
import { api } from '../../lib/api';

const input = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/15';
const fmtDate = (iso) => (iso ? new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '—');

export default function OrderDetail({ order, onClose, onSaved, onDeleted }) {
  const [draft, setDraft] = useState({
    status: order.status,
    notes: order.notes || '',
    next_action: order.next_action || '',
    next_action_at: order.next_action_at || '',
    portfolio_url: order.portfolio_url || '',
    paid_amount: order.paid_amount || 0,
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));
  const fields = CATEGORY_FIELDS[order.category] || [];
  const firstName = order.name.split(' ')[0];
  const waText =
    draft.status === 'menunggu_bayar'
      ? `Halo ${firstName}, pesanan ${order.code} (${order.template_name}, paket ${order.package_name}) sudah kami cek. Silakan transfer ${formatRupiah(order.price)} lalu kirim buktinya di sini ya.`
      : draft.status === 'selesai' && draft.portfolio_url
        ? `Halo ${firstName}, portofoliomu sudah tayang: ${draft.portfolio_url}\nSilakan dicek. Kalau ada yang perlu direvisi, balas di chat ini ya.`
        : `Halo ${firstName}, ini admin CareerFolio soal pesanan ${order.code} (${order.template_name}).`;

  const save = async () => {
    setBusy(true);
    setMsg('');
    try {
      const { order: saved } = await api.admin.updateOrder(order.id, { ...draft, paid_amount: Number(draft.paid_amount) || 0 });
      onSaved(saved);
      setMsg('Tersimpan.');
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Hapus pesanan ${order.code} beserta datanya? Tindakan ini tidak bisa dibatalkan.`)) return;
    setBusy(true);
    try {
      await api.admin.deleteOrder(order.id);
      onDeleted(order.id);
    } catch (err) {
      setMsg(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-gray-900/40" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="order-title" className="h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4">
          <div>
            <p className="font-mono text-xs text-gray-600">{order.code}</p>
            <h2 id="order-title" className="text-xl font-bold text-gray-900">{order.name}</h2>
            <p className="text-sm text-gray-700">{order.major} · {order.university} · angkatan {order.year}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900" aria-label="Tutup detail">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-8 px-6 py-6">
          <section className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-900">Status</span>
              <select className={input} value={draft.status} onChange={set('status')}>
                {ORDER_STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-900">Sudah dibayar (Rp)</span>
              <input className={input} type="number" min="0" step="1000" value={draft.paid_amount} onChange={set('paid_amount')} />
              <span className="mt-1 block text-xs text-gray-600">Tagihan {formatRupiah(order.price)}{order.paid_at ? ` · dicatat ${fmtDate(order.paid_at)}` : ''}</span>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-900">Tindak lanjut berikutnya</span>
              <input className={input} value={draft.next_action} onChange={set('next_action')} placeholder="Mis. tagih foto profil" maxLength={300} />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-gray-900">Tanggal tindak lanjut</span>
              <input className={input} type="date" value={draft.next_action_at || ''} onChange={set('next_action_at')} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-semibold text-gray-900">Tautan portofolio jadi</span>
              <input className={input} value={draft.portfolio_url} onChange={set('portfolio_url')} placeholder="https://nama.careerfolio.id" maxLength={500} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-semibold text-gray-900">Catatan percakapan & revisi</span>
              <textarea className={input} rows={5} value={draft.notes} onChange={set('notes')} maxLength={4000} />
            </label>
          </section>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={save} disabled={busy} className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-60">
              {busy ? 'Menyimpan…' : 'Simpan perubahan'}
            </button>
            <a href={`https://wa.me/${order.phone}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-800 hover:border-gray-900">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat klien
            </a>
            <span role="status" className="text-sm text-gray-700">{msg}</span>
          </div>

          <section>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-600">Data pesanan</h3>
            <dl className="divide-y divide-gray-100 rounded-xl border border-gray-200 text-sm">
              {[
                ['Masuk', fmtDate(order.created_at)],
                ['Template', `${order.template_name} (${categoryById(order.category)?.name || order.category})`],
                ['Paket', `${order.package_name} · ${formatRupiah(order.price)}`],
                ['WhatsApp', `+${order.phone}`],
                ['Email', order.email],
                ['LinkedIn', order.linkedin || '—'],
                ['Folder berkas', order.assets_link || '—'],
                ['Bio', order.bio],
                ...fields.map((f) => [f.label, Array.isArray(order.details?.[f.key]) ? order.details[f.key].join(', ') : order.details?.[f.key] || '—']),
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-3 px-4 py-3">
                  <dt className="text-gray-600">{k}</dt>
                  <dd className="col-span-2 whitespace-pre-wrap break-words text-gray-900">
                    {/^https?:\/\//.test(v) ? <a href={v} target="_blank" rel="noreferrer" className="underline">{v}</a> : v}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <button type="button" onClick={remove} disabled={busy} className="inline-flex items-center gap-2 text-sm font-semibold text-red-800 hover:underline">
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Hapus pesanan (permintaan penghapusan data)
          </button>
        </div>
      </div>
    </div>
  );
}
