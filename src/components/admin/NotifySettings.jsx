import { useEffect, useState } from 'react';
import { BellRing, CheckCircle2, CircleSlash, Send } from 'lucide-react';
import { api } from '../../lib/api';

function Channel({ on, title, detail }) {
  const Icon = on ? CheckCircle2 : CircleSlash;
  return (
    <li className="flex gap-3 py-4">
      <Icon className={on ? 'mt-0.5 h-5 w-5 shrink-0 text-green-700' : 'mt-0.5 h-5 w-5 shrink-0 text-gray-400'} aria-hidden="true" />
      <div>
        <p className="font-semibold text-gray-900">{title} <span className={on ? 'text-green-800' : 'text-gray-600'}>· {on ? 'aktif' : 'belum diatur'}</span></p>
        <p className="mt-0.5 text-sm text-gray-700">{detail}</p>
      </div>
    </li>
  );
}

/** Status notifikasi pesanan baru + tombol kirim pesan uji. */
export default function NotifySettings({ onError }) {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    api.admin.notifyStatus().then(setStatus).catch(onError);
  }, [onError]);

  const test = async () => {
    setSending(true);
    setResult(null);
    try {
      setResult(await api.admin.notifyTest());
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setSending(false);
    }
  };

  if (!status) return <p className="text-gray-600">Memuat…</p>;
  const any = status.whatsapp || status.webhook;

  return (
    <div className="max-w-3xl space-y-6">
      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <BellRing className="mt-1 h-5 w-5 text-gray-900" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-gray-900">Notifikasi pesanan baru</h2>
            <p className="mt-1 text-sm text-gray-700">Setiap pesanan masuk, admin menerima ringkasan pesanan dan tautan untuk langsung chat pelanggan.</p>
          </div>
        </div>

        <ul className="mt-4 divide-y divide-gray-100 border-t border-gray-100">
          <Channel
            on={status.whatsapp}
            title="WhatsApp (Fonnte)"
            detail={status.whatsapp
              ? `Dikirim ke ${status.recipients.join(', ')}.`
              : status.tokenSet
                ? 'Token sudah ada, tetapi nomor admin (ADMIN_NOTIFY_WA) belum diisi atau formatnya salah.'
                : 'Isi FONNTE_TOKEN dan ADMIN_NOTIFY_WA di environment variables.'}
          />
          <Channel
            on={status.webhook}
            title="Webhook"
            detail={status.webhook ? 'Pesanan juga dikirim ke webhook (mis. n8n atau Make).' : 'Opsional. Isi NOTIFY_WEBHOOK_URL untuk meneruskan pesanan ke email, Sheets, dan lainnya.'}
          />
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={test} disabled={!any || sending}
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50">
            <Send className="h-4 w-4" aria-hidden="true" /> {sending ? 'Mengirim…' : 'Kirim pesan uji'}
          </button>
          <div role="status" className="text-sm">
            {result?.error && <span className="text-red-800">{result.error}</span>}
            {result && !result.error && (
              <span className="text-gray-800">
                WhatsApp: <strong>{result.whatsapp}</strong> · Webhook: <strong>{result.webhook}</strong>
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-700">
        <h2 className="text-base font-bold text-gray-900">Cara mengaktifkan WhatsApp</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Daftar di fonnte.com, sambungkan nomor WhatsApp pengirim (sebaiknya nomor khusus bisnis, bukan nomor admin), lalu salin token perangkat.</li>
          <li>Di Vercel → Settings → Environment Variables, isi <code>FONNTE_TOKEN</code> dan <code>ADMIN_NOTIFY_WA</code> (mis. <code>6281234567890</code>; beberapa nomor dipisah koma).</li>
          <li>Isi juga <code>SITE_URL</code> agar pesan berisi tautan ke halaman admin.</li>
          <li>Redeploy, lalu tekan <strong>Kirim pesan uji</strong> di atas.</li>
        </ol>
        <p className="mt-3">Notifikasi dikirim setelah pelanggan selesai memesan. Bila gagal, pesanan tetap tersimpan dan kegagalannya tercatat di log Vercel.</p>
      </section>
    </div>
  );
}
