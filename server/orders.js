// Validasi dan pembuatan pesanan. Harga SELALU dihitung dari paket di server.
import { HttpError } from './http.js';
import { packageById, categoryById } from '../src/data/catalog.js';
import { CATEGORY_FIELDS, COMMON_LIMITS } from '../src/data/orderFields.js';
import { templateById } from '../src/data/templates/index.js';

const str = (v, max, label, required = false) => {
  const s = typeof v === 'string' ? v.trim() : '';
  if (required && !s) throw new HttpError(400, `${label} wajib diisi.`);
  if (s.length > max) throw new HttpError(400, `${label} terlalu panjang (maks ${max} karakter).`);
  return s;
};

export function normalizePhone(raw) {
  let d = String(raw || '').replace(/[^\d+]/g, '');
  if (d.startsWith('+')) d = d.slice(1);
  if (d.startsWith('0')) d = '62' + d.slice(1);
  if (d.startsWith('8')) d = '62' + d;
  return d;
}

export function orderCode(date = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  const ymd = `${String(date.getFullYear()).slice(2)}${p(date.getMonth() + 1)}${p(date.getDate())}`;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => alphabet[b % alphabet.length]).join('');
  return `CF-${ymd}-${rand}`;
}

export function validateOrder(body) {
  if (body.website) throw new HttpError(400, 'Permintaan ditolak.'); // jebakan bot (honeypot)
  const template = templateById(String(body.templateId || ''));
  if (!template) throw new HttpError(400, 'Template tidak ditemukan. Pilih ulang dari katalog.');
  const pkg = packageById(String(body.packageId || ''));
  if (!pkg) throw new HttpError(400, 'Pilih paket terlebih dahulu.');

  const name = str(body.name, COMMON_LIMITS.short, 'Nama lengkap', true);
  const email = str(body.email, COMMON_LIMITS.short, 'Email', true).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new HttpError(400, 'Format email tidak valid.');
  const phone = normalizePhone(body.phone);
  if (!/^62\d{8,13}$/.test(phone)) throw new HttpError(400, 'Nomor WhatsApp tidak valid. Contoh: 0812xxxxxxx.');
  const university = str(body.university, COMMON_LIMITS.short, 'Universitas', true);
  const major = str(body.major, COMMON_LIMITS.short, 'Jurusan', true);
  const year = str(body.year, 10, 'Tahun angkatan', true);
  if (!/^(19|20)\d{2}$/.test(year)) throw new HttpError(400, 'Tahun angkatan harus 4 angka, misalnya 2021.');
  const bio = str(body.bio, 800, 'Bio singkat', true);
  const assetsLink = str(body.assetsLink, 500, 'Tautan berkas');
  if (assetsLink && !/^https:\/\/\S+$/.test(assetsLink)) throw new HttpError(400, 'Tautan berkas harus diawali https://');
  const linkedin = str(body.linkedin, 300, 'Tautan LinkedIn');
  if (body.consent !== true) throw new HttpError(400, 'Mohon setujui pemrosesan data untuk pembuatan portofolio.');

  const fields = CATEGORY_FIELDS[template.category] || [];
  const raw = body.details && typeof body.details === 'object' ? body.details : {};
  const details = {};
  for (const f of fields) {
    let v = raw[f.key];
    if (f.type === 'multi') {
      v = Array.isArray(v) ? v.filter((x) => f.options.includes(x)) : [];
      if (f.required && v.length === 0) throw new HttpError(400, `${f.label} wajib dipilih.`);
    } else if (f.type === 'select') {
      v = typeof v === 'string' && f.options.includes(v) ? v : '';
      if (f.required && !v) throw new HttpError(400, `${f.label} wajib dipilih.`);
    } else {
      v = str(v, f.type === 'textarea' ? COMMON_LIMITS.long : COMMON_LIMITS.short, f.label, f.required);
    }
    details[f.key] = v;
  }

  return {
    template_id: template.id,
    template_name: template.name,
    category: categoryById(template.category)?.id || template.category,
    package_id: pkg.id,
    package_name: pkg.name,
    price: pkg.price,
    name,
    email,
    phone,
    university,
    major,
    year,
    bio,
    linkedin,
    assets_link: assetsLink,
    details,
    status: 'baru',
  };
}
