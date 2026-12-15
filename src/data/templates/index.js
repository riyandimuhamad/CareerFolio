// Indeks semua template. Dipakai katalog, preview, form pesanan, DAN server (validasi pesanan).
import { MAJOR_TEMPLATES } from './majors/index.js';

export const TEMPLATES = MAJOR_TEMPLATES;

// Tautan lama (template rancangan awal yang sudah dipensiunkan) diarahkan ke penggantinya.
const ALIASES = {
  'health-1': 'dokter-umum', 'health-2': 'dokter-umum', 'health-3': 'dokter-umum',
  'agro-1': 'agroteknologi', 'agro-2': 'ilmu-tanah', 'agro-3': 'teknik-pertanian',
  'tech-1': 'teknik-mesin', 'tech-2': 'teknik-industri', 'tech-3': 'teknik-sipil', 'tech-mech': 'teknik-mesin',
  'law-prac': 'ilmu-hukum', 'biz-fin': 'akuntansi',
};

const byId = new Map(TEMPLATES.map((t) => [t.id, t]));
export const templateById = (id) => byId.get(id) || byId.get(ALIASES[id]) || null;
export const templatesByCategory = (categoryId) => TEMPLATES.filter((t) => t.category === categoryId);
