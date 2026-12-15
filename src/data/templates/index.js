// Indeks semua template. Dipakai katalog, preview, form pesanan, DAN server (validasi pesanan).
import { legacyData } from './legacy.js';
import { MAJOR_TEMPLATES } from './majors/index.js';

// Template rancangan awal: komponen JSX sendiri (lihat src/components/templates/registry.js).
const LEGACY_META = [
  { id: 'health-1', category: 'kesehatan', major: 'Pendidikan Dokter', desc: 'Satu halaman ringkas: profil, STR, rotasi klinis, dan sertifikasi.' },
  { id: 'health-2', category: 'kesehatan', major: 'Pendidikan Dokter', desc: 'Hero dua kolom, linimasa pendidikan, dan bagian riset.' },
  { id: 'health-3', category: 'kesehatan', major: 'Pendidikan Dokter', desc: 'Gaya eksekutif untuk calon klinisi-peneliti.' },
  { id: 'agro-1', category: 'pertanian', major: 'Agroteknologi', desc: 'Dokumentasi lapangan dengan angka hasil di setiap proyek.' },
  { id: 'agro-2', category: 'pertanian', major: 'Ilmu Tanah', desc: 'Tata letak asimetris untuk peneliti dan calon S2.' },
  { id: 'agro-3', category: 'pertanian', major: 'Teknik Pertanian', desc: 'Nuansa dasbor sensor untuk smart farming.' },
  { id: 'tech-1', category: 'teknik', major: 'Teknik Mesin', desc: 'Lembar kerja teknis untuk proyek desain dan prototipe.' },
  { id: 'tech-2', category: 'teknik', major: 'Teknik Industri', desc: 'Panel instrumen bergaya industri.' },
  { id: 'tech-3', category: 'teknik', major: 'Teknik Sipil', desc: 'Latar blueprint bergerak untuk proyek struktur.' },
  { id: 'tech-mech', category: 'teknik', major: 'Teknik Mesin', desc: 'Kepala gambar ala blueprint dan tabel spesifikasi proyek.' },
  { id: 'law-prac', category: 'hukum', major: 'Ilmu Hukum', desc: 'Elegan untuk moot court, legal drafting, dan publikasi.' },
  { id: 'biz-fin', category: 'ekonomi', major: 'Akuntansi', desc: 'Dasbor gelap untuk angka keuangan dan sertifikasi.' },
];

const LEGACY = LEGACY_META.map((m) => ({
  ...m,
  name: legacyData[m.id].name.replace(/^CareerFolio /, ''),
  kind: 'legacy',
  content: legacyData[m.id].mockContent,
}));

export const TEMPLATES = [...MAJOR_TEMPLATES, ...LEGACY];

const byId = new Map(TEMPLATES.map((t) => [t.id, t]));
export const templateById = (id) => byId.get(id) || null;
export const templatesByCategory = (categoryId) => TEMPLATES.filter((t) => t.category === categoryId);
