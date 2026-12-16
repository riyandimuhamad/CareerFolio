// Notifikasi admin saat ada pesanan baru.
//
// - WhatsApp lewat Fonnte (fonnte.com): isi FONNTE_TOKEN dan ADMIN_NOTIFY_WA
//   (satu nomor atau beberapa dipisah koma, format 62xxx atau 08xxx).
// - Webhook (opsional): isi NOTIFY_WEBHOOK_URL. Bila NOTIFY_WEBHOOK_SECRET diisi,
//   badan permintaan ditandatangani di header X-CF-Signature: sha256=<hex>.
//   Cocok untuk n8n, Make, Zapier, atau pengirim email.
//
// Tidak diisi = tidak ada yang dikirim. Kegagalan kirim hanya dicatat di log dan
// tidak pernah menggagalkan pesanan pelanggan.
import { createHmac } from 'node:crypto';
import { formatRupiah } from '../src/data/catalog.js';

const FONNTE_URL = process.env.FONNTE_API_URL || 'https://api.fonnte.com/send';
const TIMEOUT_MS = 8000;

const normalize = (n) => n.replace(/[^\d]/g, '').replace(/^0/, '62');

function targets() {
  return [...new Set((process.env.ADMIN_NOTIFY_WA || '').split(',').map(normalize).filter((n) => /^62\d{8,13}$/.test(n)))];
}

const mask = (n) => `${n.slice(0, 4)}••••${n.slice(-3)}`;

export function notifyChannels() {
  return {
    whatsapp: Boolean(process.env.FONNTE_TOKEN && targets().length),
    webhook: Boolean(process.env.NOTIFY_WEBHOOK_URL),
    recipients: targets().map(mask),
    tokenSet: Boolean(process.env.FONNTE_TOKEN),
  };
}

/** Satu baris teks pelanggan: tanpa ganti baris agar tidak bisa memalsukan baris pesan. */
const line = (v, max = 120) =>
  String(v ?? '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').replace(/[*_~`]/g, '').trim().slice(0, max) || '-';

function siteUrl(path) {
  const base = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/+$/, '');
  if (!base || base.includes('example')) return null;
  return `${base}${path}`;
}

/** Pesan WhatsApp untuk admin. `o` adalah baris pesanan yang baru disimpan. */
export function orderMessage(o) {
  const admin = siteUrl('/admin');
  const phone = String(o.phone || '').replace(/[^\d]/g, '');
  const firstName = line(o.name, 40).split(' ')[0];
  const greet = encodeURIComponent(`Halo ${firstName}, terima kasih sudah memesan portofolio di CareerFolio (kode ${o.code}). Kami bantu proses ya.`);
  return [
    '*Pesanan baru CareerFolio*',
    '',
    `Kode: ${line(o.code, 30)}`,
    `Nama: ${line(o.name)}`,
    `Jurusan: ${line(o.major)} · ${line(o.university)}`,
    `Angkatan/lulus: ${line(o.year, 20)}`,
    `Template: ${line(o.template_name)}`,
    `Paket: ${line(o.package_name)} (${formatRupiah(o.price)})`,
    `Email: ${line(o.email, 80)}`,
    '',
    phone ? `Chat pelanggan: https://wa.me/${phone}?text=${greet}` : null,
    admin ? `Buka admin: ${admin}` : null,
  ].filter((l) => l !== null).join('\n');
}

export function testMessage() {
  return ['*Tes notifikasi CareerFolio*', '', 'Kalau pesan ini masuk, notifikasi pesanan baru sudah tersambung.', `Waktu: ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })} WIB`].join('\n');
}

async function sendWhatsApp(message) {
  const form = new FormData();
  form.append('target', targets().join(','));
  form.append('message', message);
  form.append('countryCode', '62');
  const res = await fetch(FONNTE_URL, {
    method: 'POST',
    headers: { Authorization: process.env.FONNTE_TOKEN },
    body: form,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || out?.status === false) throw new Error(`Fonnte: ${line(out?.reason || res.status, 160)}`);
}

async function sendWebhook(event, message, data) {
  const body = JSON.stringify({ event, message, data, sentAt: new Date().toISOString() });
  const headers = { 'content-type': 'application/json' };
  if (process.env.NOTIFY_WEBHOOK_SECRET) {
    headers['x-cf-signature'] = `sha256=${createHmac('sha256', process.env.NOTIFY_WEBHOOK_SECRET).update(body).digest('hex')}`;
  }
  const res = await fetch(process.env.NOTIFY_WEBHOOK_URL, { method: 'POST', headers, body, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`Webhook: ${res.status}`);
}

/**
 * Kirim ke semua saluran yang aktif. Hasil per saluran: "terkirim", "gagal: ...", atau "mati".
 * Tidak pernah melempar error.
 */
export async function notifyAdmin(event, message, data = {}) {
  const ch = notifyChannels();
  const result = { whatsapp: 'mati', webhook: 'mati' };
  await Promise.all([
    ch.whatsapp && sendWhatsApp(message).then(() => (result.whatsapp = 'terkirim'), (e) => (result.whatsapp = `gagal: ${e?.message || e}`)),
    ch.webhook && sendWebhook(event, message, data).then(() => (result.webhook = 'terkirim'), (e) => (result.webhook = `gagal: ${e?.message || e}`)),
  ]);
  for (const [k, v] of Object.entries(result)) if (v.startsWith('gagal')) console.warn(`[notify] ${k} ${event}: ${v}`);
  return result;
}

/** Data ringkas untuk webhook: tanpa catatan bebas pelanggan. */
export const orderPayload = (o) => ({
  code: o.code, name: o.name, email: o.email, phone: o.phone, major: o.major, university: o.university,
  year: o.year, template: o.template_name, templateId: o.template_id, package: o.package_name, price: o.price, createdAt: o.created_at,
});
