// Sumber tunggal kategori, paket, dan status pesanan.
// Dipakai di browser DAN di server (api/), jadi jangan impor apa pun yang khusus browser.

export const CATEGORIES = [
  { id: 'kesehatan', name: 'Kesehatan & Medis', short: 'Kesehatan', badge: 'health', who: 'Kedokteran, Keperawatan, Farmasi, Gizi, Kesehatan Masyarakat' },
  { id: 'pertanian', name: 'Pertanian, Hayati & Lingkungan', short: 'Pertanian & Hayati', badge: 'agro', who: 'Agroteknologi, Peternakan, Kehutanan, Perikanan, Pangan' },
  { id: 'teknik', name: 'Teknik', short: 'Teknik', badge: 'tech', who: 'Sipil, Mesin, Elektro, Industri, Kimia, Arsitektur' },
  { id: 'komputer', name: 'Ilmu Komputer & Data', short: 'Komputer & Data', badge: 'tech', who: 'Informatika, Sistem Informasi, Sains Data' },
  { id: 'mipa', name: 'Matematika & Ilmu Alam', short: 'MIPA', badge: 'tech', who: 'Matematika, Statistika, Fisika, Kimia, Astronomi' },
  { id: 'hukum', name: 'Hukum & Ilmu Sosial', short: 'Hukum & Soshum', badge: 'law', who: 'Hukum, HI, Politik, Sosiologi, Psikologi, Komunikasi' },
  { id: 'bahasa', name: 'Bahasa, Sastra & Budaya', short: 'Bahasa & Budaya', badge: 'law', who: 'Sastra, Linguistik, Sejarah, Arkeologi, Filsafat' },
  { id: 'pendidikan', name: 'Pendidikan & Keguruan', short: 'Pendidikan', badge: 'agro', who: 'PGSD, PAUD, BK, pendidikan bidang studi, olahraga' },
  { id: 'ekonomi', name: 'Ekonomi & Bisnis', short: 'Ekonomi & Bisnis', badge: 'biz', who: 'Akuntansi, Manajemen, Ekonomi, Pariwisata, Logistik' },
  { id: 'seni', name: 'Seni, Desain & Media', short: 'Seni & Desain', badge: 'gray', who: 'DKV, Desain Produk, Interior, Musik, Tari, Film' },
  { id: 'agama', name: 'Studi Agama', short: 'Studi Agama', badge: 'law', who: 'Studi Islam, Teologi, dan pendidikan agama' },
];

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id);

export const PACKAGES = [
  {
    id: 'mahasiswa',
    name: 'Mahasiswa',
    price: 299000,
    revisions: '1x revisi minor',
    features: ['Portofolio online di subdomain CareerFolio', '1x revisi minor', 'Bantuan lewat WhatsApp & email'],
  },
  {
    id: 'fresh-graduate',
    name: 'Fresh Graduate',
    price: 499000,
    popular: true,
    revisions: '3x revisi konten',
    features: ['Semua isi paket Mahasiswa', '3x revisi konten', 'Prioritas pengerjaan 1x24 jam setelah data lengkap'],
  },
  {
    id: 'custom-domain',
    name: 'Custom Domain',
    price: 799000,
    revisions: 'Revisi tanpa batas selama 1 bulan',
    features: ['Semua isi paket Fresh Graduate', 'Domain .com / .id pribadi (1 tahun) + SSL', 'Revisi tanpa batas selama 1 bulan'],
  },
];

export const EXTRA_REVISION_PRICE = 99000;

export const packageById = (id) => PACKAGES.find((p) => p.id === id);

export const ORDER_STATUSES = [
  { id: 'baru', label: 'Baru masuk', tone: 'blue' },
  { id: 'dihubungi', label: 'Sudah dihubungi', tone: 'amber' },
  { id: 'menunggu_bayar', label: 'Menunggu pembayaran', tone: 'amber' },
  { id: 'lunas', label: 'Lunas, antre', tone: 'violet' },
  { id: 'dikerjakan', label: 'Sedang dikerjakan', tone: 'blue' },
  { id: 'revisi', label: 'Revisi', tone: 'amber' },
  { id: 'selesai', label: 'Selesai dikirim', tone: 'green' },
  { id: 'batal', label: 'Batal', tone: 'gray' },
];

export const statusById = (id) => ORDER_STATUSES.find((s) => s.id === id);

export const formatRupiah = (n) =>
  'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
