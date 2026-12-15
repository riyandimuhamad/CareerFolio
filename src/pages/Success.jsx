import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import SEO from '../components/common/SEO';
import { formatRupiah } from '../data/catalog';
import { SITE, waLink } from '../lib/site';

function readOrder() {
  try {
    return JSON.parse(sessionStorage.getItem('cf_last_order') || 'null');
  } catch {
    return null;
  }
}

const Success = () => {
  const [order] = useState(readOrder);
  const [copied, setCopied] = useState(false);
  if (!order) return <Navigate to="/catalog" replace />;

  const message =
    `Halo CareerFolio, saya ${order.name}, ${order.major} ${order.university}.\n` +
    `Saya baru mengirim pesanan ${order.code}: ${order.templateName}, paket ${order.packageName} (${formatRupiah(order.price)}).\n` +
    'Mohon konfirmasinya. Terima kasih.';
  const wa = waLink(message);
  const bank = SITE.bank;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* tidak didukung */
    }
  };

  return (
    <div className="bg-gray-50 py-14 px-4">
      <SEO title="Pesanan terkirim | CareerFolio" noindex />
      <div className="max-w-xl mx-auto">
        <div className="rounded-2xl bg-white border border-gray-100 shadow-xl p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-5">
            <CheckCircle2 className="h-8 w-8 text-green-800" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Pesanan terkirim</h1>
          <p className="mt-3 text-gray-700">
            Kode pesananmu <strong className="font-mono text-gray-900">{order.code}</strong>. Simpan kode ini untuk konfirmasi.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-left text-sm">
            <div className="rounded-lg bg-gray-50 p-3"><dt className="text-gray-600">Template</dt><dd className="font-semibold text-gray-900">{order.templateName}</dd></div>
            <div className="rounded-lg bg-gray-50 p-3"><dt className="text-gray-600">Paket</dt><dd className="font-semibold text-gray-900">{order.packageName} · {formatRupiah(order.price)}</dd></div>
          </dl>
        </div>

        <ol className="mt-8 space-y-4">
          <li className="rounded-2xl bg-white border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900">1. Kabari kami lewat WhatsApp</h2>
            <p className="mt-1 text-sm text-gray-700">Pesan di bawah sudah berisi kode pesananmu. Boleh diubah sebelum dikirim.</p>
            <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-gray-800 font-sans">{message}</pre>
            <div className="mt-4 flex flex-wrap gap-3">
              {wa ? (
                <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 font-semibold text-white hover:bg-green-800">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Buka WhatsApp
                </a>
              ) : (
                <p className="text-sm text-amber-800 bg-amber-50 rounded-lg px-3 py-2">Nomor WhatsApp admin belum diatur. Admin akan menghubungimu lewat nomor yang kamu isi.</p>
              )}
              <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-800 hover:border-gray-900">
                <Copy className="h-4 w-4" aria-hidden="true" /> {copied ? 'Tersalin' : 'Salin pesan'}
              </button>
            </div>
          </li>

          <li className="rounded-2xl bg-white border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900">2. Bayar setelah dikonfirmasi</h2>
            <p className="mt-1 text-sm text-gray-700">
              Admin memeriksa datamu dan mengonfirmasi dalam 1x24 jam. Setelah itu baru transfer <strong>{formatRupiah(order.price)}</strong>, lalu kirim bukti transfernya di chat yang sama.
            </p>
            {bank.account ? (
              <dl className="mt-4 rounded-lg bg-gray-50 p-4 text-sm space-y-1">
                <div className="flex justify-between gap-4"><dt className="text-gray-600">Bank</dt><dd className="font-semibold text-gray-900">{bank.name}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-gray-600">No. rekening</dt><dd className="font-mono font-semibold text-gray-900">{bank.account}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-gray-600">Atas nama</dt><dd className="font-semibold text-gray-900">{bank.holder}</dd></div>
              </dl>
            ) : (
              <p className="mt-3 text-sm text-gray-700">Detail rekening dan QRIS dikirim admin di WhatsApp.</p>
            )}
            {SITE.qrisImage && <img src={SITE.qrisImage} alt="Kode QRIS CareerFolio" className="mt-4 mx-auto w-56 rounded-lg border border-gray-200" />}
          </li>

          <li className="rounded-2xl bg-white border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900">3. Portofolio dikerjakan</h2>
            <p className="mt-1 text-sm text-gray-700">Setelah pembayaran diterima, kami menyusun portofoliomu dan mengirim tautannya untuk kamu periksa sebelum revisi.</p>
          </li>
        </ol>

        <div className="mt-8 text-center">
          <Link to="/" className="text-sm font-semibold text-gray-700 underline hover:text-gray-900">Kembali ke beranda</Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
