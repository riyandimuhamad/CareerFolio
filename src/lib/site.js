// Konfigurasi publik (boleh terlihat pengunjung). Diisi lewat .env (awalan VITE_).
const env = import.meta.env;

export const SITE = {
  name: 'CareerFolio',
  owner: 'Riyandi Muhammad Rizki',
  url: env.VITE_SITE_URL || '',
  adminWa: (env.VITE_ADMIN_WA || '').replace(/\D/g, ''),
  email: env.VITE_CONTACT_EMAIL || '',
  bank: {
    name: env.VITE_BANK_NAME || '',
    account: env.VITE_BANK_ACCOUNT || '',
    holder: env.VITE_BANK_HOLDER || '',
  },
  qrisImage: env.VITE_QRIS_IMAGE || '',
};

export const waLink = (text) =>
  SITE.adminWa ? `https://wa.me/${SITE.adminWa}?text=${encodeURIComponent(text)}` : null;
