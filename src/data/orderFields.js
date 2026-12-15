// Kolom tambahan form pesanan per rumpun jurusan (PRD bagian 7.4).
// type: text | textarea | select | multi
// Dipakai form di browser dan validasi di server.

export const COMMON_LIMITS = { short: 120, long: 2000 };

export const CATEGORY_FIELDS = {
  kesehatan: [
    { key: 'gelar', label: 'Gelar / profesi', type: 'select', options: ['Mahasiswa kedokteran', 'dr.', 'Ns. (Perawat)', 'apt. (Apoteker)', 'Bidan', 'Ahli Gizi', 'Lainnya'], required: true },
    { key: 'str', label: 'Nomor STR (opsional)', type: 'text', hint: 'Boleh dikosongkan. Hanya ditampilkan bila Anda setuju.' },
    { key: 'rotasi', label: 'Rotasi klinis / stase', type: 'textarea', hint: 'Satu baris per stase: bagian, tempat, durasi, hal yang dipelajari.', required: true },
    { key: 'sertifikasi', label: 'Sertifikasi medis', type: 'textarea', hint: 'Misalnya BLS, ACLS, UKMPPD. Pisahkan dengan koma.' },
  ],
  pertanian: [
    { key: 'fokus', label: 'Fokus bidang', type: 'multi', options: ['Hama & penyakit', 'Tanah', 'Ternak', 'Air & irigasi', 'Panen & pascapanen', 'Kehutanan', 'Agribisnis', 'Lingkungan'], required: true },
    { key: 'lapangan', label: 'Pengalaman lapangan', type: 'textarea', hint: 'Satu baris per kegiatan: lokasi, tema, durasi, hasil.', required: true },
    { key: 'sertifikasi', label: 'Sertifikasi', type: 'textarea', hint: 'Misalnya pertanian organik, AMDAL, GIS. Pisahkan dengan koma.' },
    { key: 'publikasi', label: 'Publikasi / riset (tautan)', type: 'textarea' },
  ],
  teknik: [
    { key: 'spesialisasi', label: 'Spesialisasi', type: 'select', options: ['Sipil', 'Mesin', 'Elektro', 'Industri', 'Arsitektur', 'Lainnya'], required: true },
    { key: 'softskill', label: 'Soft skill', type: 'multi', options: ['Kepemimpinan', 'Kerja tim', 'Komunikasi', 'Pemecahan masalah', 'Manajemen proyek'] },
    { key: 'tools', label: 'Software / alat yang dikuasai', type: 'text', hint: 'Misalnya AutoCAD, SAP2000, MATLAB, PLC.', required: true },
    { key: 'proyek', label: 'Proyek', type: 'textarea', hint: 'Satu baris per proyek: nama, peran, deskripsi singkat, hasil.', required: true },
    { key: 'sertifikasi', label: 'Sertifikasi teknis', type: 'textarea', hint: 'Misalnya K3, BIM, AutoCAD. Pisahkan dengan koma.' },
  ],
  hukum: [
    { key: 'bidang', label: 'Bidang keahlian', type: 'multi', options: ['Hukum korporasi', 'Ketenagakerjaan', 'HAM', 'Hukum internasional', 'Pidana', 'Pendidikan', 'Komunikasi', 'Kebijakan publik'], required: true },
    { key: 'pengalaman', label: 'Pengalaman (magang, organisasi, kerja)', type: 'textarea', hint: 'Satu baris per pengalaman: posisi, organisasi, durasi.', required: true },
    { key: 'moot', label: 'Moot court / lomba', type: 'textarea', hint: 'Kompetisi, peran, hasil.' },
    { key: 'publikasi', label: 'Publikasi / tulisan (tautan)', type: 'textarea' },
    { key: 'penghargaan', label: 'Penghargaan', type: 'textarea' },
  ],
  ekonomi: [
    { key: 'kompetensi', label: 'Kompetensi utama', type: 'multi', options: ['Keuangan', 'Akuntansi', 'Pajak', 'Pemasaran', 'Kewirausahaan', 'Analisis data', 'Manajemen SDM'], required: true },
    { key: 'pengalaman', label: 'Pengalaman bisnis / proyek', type: 'textarea', hint: 'Satu baris per pengalaman: nama, peran, hasil atau angka.', required: true },
    { key: 'pencapaian', label: 'Angka pencapaian', type: 'textarea', hint: 'Misalnya omzet yang dikelola, pertumbuhan %, jumlah klien. Tulis yang benar-benar bisa Anda buktikan.' },
    { key: 'sertifikasi', label: 'Sertifikasi bisnis', type: 'textarea', hint: 'Misalnya Brevet Pajak, Google Analytics. Pisahkan dengan koma.' },
  ],
  komputer: [
    { key: 'peran', label: 'Peran yang dituju', type: 'select', options: ['Software engineer', 'Frontend', 'Backend', 'Mobile', 'Data analyst', 'Data scientist', 'UI/UX', 'Jaringan & keamanan', 'Lainnya'], required: true },
    { key: 'stack', label: 'Bahasa & tools', type: 'text', hint: 'Misalnya Python, SQL, React, Docker.', required: true },
    { key: 'proyek', label: 'Proyek', type: 'textarea', hint: 'Satu baris per proyek: nama, peran, teknologi, hasil, tautan GitHub/demo.', required: true },
    { key: 'sertifikasi', label: 'Sertifikasi / lomba', type: 'textarea' },
  ],
  mipa: [
    { key: 'bidang', label: 'Bidang minat', type: 'text', hint: 'Misalnya statistika terapan, fisika material, kimia analitik.', required: true },
    { key: 'riset', label: 'Riset / tugas akhir', type: 'textarea', hint: 'Judul, metode, hasil utama.', required: true },
    { key: 'tools', label: 'Instrumen & software', type: 'text', hint: 'Misalnya R, Python, HPLC, XRD, Origin.' },
    { key: 'publikasi', label: 'Publikasi / poster / lomba', type: 'textarea' },
  ],
  bahasa: [
    { key: 'bahasa', label: 'Bahasa yang dikuasai & tingkatnya', type: 'text', required: true },
    { key: 'karya', label: 'Karya / riset / terjemahan', type: 'textarea', hint: 'Judul, jenis, tempat terbit atau tautan.', required: true },
    { key: 'pengalaman', label: 'Pengalaman (mengajar, penyuntingan, pemanduan, dll.)', type: 'textarea' },
    { key: 'sertifikat', label: 'Sertifikat bahasa', type: 'text', hint: 'Misalnya TOEFL ITP, JLPT N3, UKBI.' },
  ],
  pendidikan: [
    { key: 'jenjang', label: 'Jenjang yang diajar', type: 'multi', options: ['PAUD/TK', 'SD', 'SMP', 'SMA/SMK', 'Bimbel/kursus', 'Pendidikan nonformal'], required: true },
    { key: 'ppl', label: 'PPL / pengalaman mengajar', type: 'textarea', hint: 'Sekolah, kelas, mata pelajaran, durasi.', required: true },
    { key: 'perangkat', label: 'Perangkat & media ajar yang pernah dibuat', type: 'textarea' },
    { key: 'sertifikat', label: 'Sertifikat / pelatihan', type: 'textarea' },
  ],
  seni: [
    { key: 'disiplin', label: 'Disiplin', type: 'select', options: ['Desain komunikasi visual', 'Desain produk', 'Desain interior', 'Seni rupa', 'Musik', 'Tari', 'Teater', 'Film & animasi', 'Fotografi', 'Kriya', 'Lainnya'], required: true },
    { key: 'karya', label: 'Karya pilihan', type: 'textarea', hint: 'Satu baris per karya: judul, tahun, medium/peran, tempat tampil/pameran.', required: true },
    { key: 'tools', label: 'Software / alat / instrumen', type: 'text' },
    { key: 'pameran', label: 'Pameran, pentas, festival', type: 'textarea' },
  ],
  agama: [
    { key: 'konsentrasi', label: 'Konsentrasi studi', type: 'text', required: true },
    { key: 'pengalaman', label: 'Pengalaman (mengajar, pendampingan, organisasi, penyiaran)', type: 'textarea', required: true },
    { key: 'karya', label: 'Tulisan / kajian / karya', type: 'textarea' },
    { key: 'sertifikat', label: 'Sertifikat / pelatihan', type: 'textarea' },
  ],
};
