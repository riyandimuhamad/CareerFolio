import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'hukum';

export default [
  T('hubungan-masyarakat', K, 'Hubungan Masyarakat (PR)', 'editorial-bata', 'Rilis', 'Media relations, acara, dan komunikasi korporat.', {
    person: person('Cynthia Maharani, S.I.Kom.', 'Public relations officer', { univ: 'Universitas Padjadjaran', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk PR, corporate communication, atau humas pemerintah' },
      'Saya menulis rilis yang jurnalis mau baca sampai paragraf terakhir dan menyiapkan juru bicara agar tidak gugup di depan kamera. Pengalaman saya di agensi dan humas kampus.'),
    highlights: hl(['46', 'liputan media dari 1 acara'], ['14', 'rilis pers'], ['3', 'acara peluncuran'], ['1', 'simulasi krisis']),
    sections: [
      S.works('Pekerjaan pilihan', [
        { title: 'Peluncuran program beasiswa kampus', year: 2024, medium: 'Konferensi pers dan media visit', place: 'Humas universitas (magang)', note: '46 liputan media cetak dan daring dalam satu minggu.', role: 'Koordinator media' },
        { title: 'Simulasi komunikasi krisis', year: 2024, medium: 'Holding statement, Q&A, pelatihan juru bicara', place: 'Agensi PR (magang)', role: 'Penulis' },
        { title: 'Newsletter internal bulanan', year: 2023, medium: '6 edisi', place: 'Perusahaan klien agensi', role: 'Penulis & editor' },
      ]),
      S.skills('Keahlian', { Komunikasi: ['Penulisan rilis', 'Media relations', 'Pelatihan juru bicara'], Alat: ['Monitoring media', 'Canva', 'Google Workspace'] }),
    ],
  }),

  T('periklanan', K, 'Periklanan / Komunikasi Pemasaran', 'studio-kuning', 'Kampanye', 'Ide kampanye, copywriting, dan hasil yang terukur.', {
    person: person('Reza Pahlevi, S.I.Kom.', 'Copywriter', { univ: 'Universitas Mercu Buana', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk copywriter atau creative strategist' },
      'Saya menulis kalimat pendek yang harus bekerja keras: di papan reklame, di caption, dan di tiga detik pertama video. Ide saya selalu berangkat dari kebiasaan kecil orang yang jarang diperhatikan.'),
    sections: [
      S.works('Karya', [
        { title: '"Pulang Bawa Cerita" — kampanye mudik', year: 2024, medium: 'Video, OOH, media sosial', place: 'Kompetisi iklan mahasiswa', note: 'Juara 1 kategori kampanye terintegrasi.', role: 'Copywriter & konsep' },
        { title: 'Peluncuran sambal kemasan UMKM', year: 2024, medium: 'Konten 30 hari', place: 'Klien lepas', note: 'Penjualan daring naik 2,3 kali pada bulan pertama.', role: 'Strategi & copy' },
        { title: 'Iklan layanan masyarakat donor darah', year: 2023, medium: 'Poster & radio 30 detik', place: 'PMI kota (relawan)', role: 'Copywriter' },
      ]),
      S.exp('Magang', [exp('2024', 'Copywriter intern', 'Agensi iklan, Jakarta', ['Menulis naskah untuk 5 merek dan ikut presentasi ke klien.'])]),
    ],
  }),

  T('ilmu-pemerintahan', K, 'Ilmu Pemerintahan', 'metrik-navy', 'Desa', 'Tata kelola pemerintahan daerah dan desa, kebijakan, dan pelayanan.', {
    person: person('Muhammad Yusuf Lubis, S.IP.', 'Analis pemerintahan', { univ: 'Universitas Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk CPNS, pendamping desa, atau lembaga riset' },
      'Saya tertarik pada pemerintahan di tingkat paling dekat dengan warga: desa dan kelurahan. Skripsi saya mengevaluasi keterbukaan anggaran desa dan bagaimana warga bisa ikut mengawasinya.'),
    highlights: hl(['12', 'desa dievaluasi'], ['5 dari 12', 'desa memasang baliho APBDes'], ['2', 'musdes difasilitasi'], ['1', 'policy brief']),
    sections: [
      S.proj('Riset', [proj('Keterbukaan informasi APBDes di Kabupaten Deli Serdang', '2024', 'Skripsi', 'Pengecekan dokumen publik, wawancara perangkat desa, dan survei 240 warga.', 'Hanya 5 dari 12 desa memasang informasi anggaran; rekomendasi papan informasi sederhana dan unggahan bulanan.')]),
      S.exp('Pengalaman', [exp('2024', 'Pendamping KKN tematik', 'Program kampus–pemerintah kabupaten', ['Membantu penyusunan RKPDes dan memfasilitasi 2 musyawarah desa.'])]),
      S.skills('Keahlian', { Analisis: ['Analisis kebijakan', 'Survei', 'Wawancara'], Pemerintahan: ['Perencanaan desa', 'Regulasi daerah'] }),
    ],
  }),

  T('studi-pembangunan', K, 'Studi Pembangunan / Pembangunan Sosial', 'lapangan-kopi', 'Program', 'Evaluasi program pembangunan, data, dan partisipasi.', {
    person: person('Ayu Kartika Sari, S.Sos.', 'Monitoring & evaluation officer', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk M&E di NGO atau lembaga pembangunan' },
      'Saya mengukur apakah program benar-benar mengubah sesuatu. Pengalaman saya menyusun kerangka logika, kuesioner baseline, dan laporan yang jujur tentang yang berhasil maupun yang tidak.'),
    highlights: hl(['480', 'rumah tangga baseline'], ['1', 'kerangka M&E'], ['KoboToolbox', 'pengumpulan data'], ['12', 'indikator dipantau']),
    sections: [
      S.proj('Pekerjaan', [proj('Baseline program air bersih desa', '2024', 'Staf M&E magang', 'Kerangka logika, 12 indikator, survei 480 rumah tangga dengan formulir digital, dan pelatihan enumerator lokal.', 'Data baseline menjadi acuan evaluasi tengah program.', { specs: [['Alat', 'KoboToolbox, Stata'], ['Enumerator', '16 pemuda desa']] })]),
      S.table('Cuplikan indikator', ['Indikator', 'Baseline', 'Target'], [
        ['Akses air layak', '54%', '80%'],
        ['Waktu ambil air per hari', '64 menit', '< 30 menit'],
        ['Diare balita (2 minggu terakhir)', '17%', '< 10%'],
      ]),
    ],
  }),

  T('administrasi-fiskal', K, 'Administrasi Fiskal / Perpajakan Publik', 'swiss-biru', 'APBD', 'Analisis pajak daerah, anggaran, dan keuangan publik.', {
    person: person('Rahmad Hidayat, S.A.P.', 'Analis keuangan daerah', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk CPNS, konsultan pajak, atau analis anggaran' },
      'Saya meneliti mengapa potensi pajak daerah sering jauh lebih besar dari realisasinya. Magang di badan pendapatan daerah memperlihatkan bahwa data wajib pajak yang rapi sama pentingnya dengan tarif.'),
    highlights: hl(['38%', 'kesenjangan potensi–realisasi PBB'], ['2.600', 'objek pajak dicocokkan'], ['Brevet', 'pajak A & B'], ['1', 'rekomendasi diadopsi']),
    sections: [
      S.proj('Riset', [proj('Potensi dan realisasi PBB-P2 kota', '2024', 'Skripsi & magang', 'Pencocokan data objek pajak dengan peta bidang, dan analisis tunggakan.', 'Kesenjangan 38%; pemutakhiran data di 2 kelurahan menambah 340 objek pajak.')]),
      S.exp('Magang', [exp('2024', 'Magang', 'Badan pendapatan daerah', ['Verifikasi data objek pajak dan penyusunan laporan realisasi bulanan.'])]),
      S.cred('Sertifikasi', [cred('Brevet Pajak A & B', 'Lembaga pelatihan pajak', 2024)]),
    ],
  }),

  T('kearsipan', K, 'Kearsipan / Manajemen Informasi Arsip', 'akademik-klasik', 'Berkas', 'Penataan arsip, digitalisasi, dan retensi.', {
    person: person('Fitri Handayani, A.Md.', 'Arsiparis', { univ: 'Universitas Gadjah Mada (Sekolah Vokasi)', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk arsiparis instansi atau perusahaan' },
      'Saya membenahi gudang arsip yang tumpukannya setinggi dada menjadi rak berlabel yang bisa ditelusuri. Pekerjaan ini menuntut sabar, teliti, dan paham aturan retensi.'),
    highlights: hl(['86 m', 'linier arsip ditata'], ['4.200', 'berkas didigitalkan'], ['JRA', 'jadwal retensi disusun'], ['< 3 menit', 'waktu temu kembali']),
    sections: [
      S.proj('Pekerjaan', [proj('Penataan arsip inaktif kantor dinas', '2024', 'Magang', 'Pemilahan, deskripsi, pemberkasan, dan penyusunan daftar arsip inaktif sesuai klasifikasi.', '86 meter linier tertata; arsip dapat ditemukan dalam kurang dari 3 menit.')]),
      S.skills('Keahlian', { Kearsipan: ['Klasifikasi arsip', 'Jadwal retensi', 'Penyusutan'], Digital: ['Pemindaian', 'Metadata', 'Aplikasi arsip dinamis'] }),
      S.cred('Pelatihan', [cred('Pengelolaan arsip dinamis', 'Lembaga kearsipan', 2024)]),
    ],
  }),

  T('sekretari', K, 'Administrasi Perkantoran / Sekretari', 'swiss-ungu', 'Agenda', 'Manajemen kantor, korespondensi, dan dukungan pimpinan.', {
    person: person('Melinda Kusuma Dewi, A.Md.', 'Sekretaris eksekutif', { univ: 'Politeknik Negeri Semarang', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk sekretaris atau staf administrasi' },
      'Saya menjaga agenda pimpinan tetap masuk akal, menyiapkan rapat sampai notulen terkirim, dan menulis surat resmi dalam bahasa Indonesia dan Inggris.'),
    highlights: hl(['120+', 'rapat disiapkan'], ['TOEIC 820', 'bahasa Inggris'], ['24 jam', 'notulen terkirim'], ['MOS', 'sertifikasi Word & Excel']),
    sections: [
      S.exp('Pengalaman', [exp('2024', 'Sekretaris magang', 'Kantor direksi perusahaan manufaktur', ['Pengaturan agenda, perjalanan dinas, dan korespondensi dua bahasa.', 'Notulen rapat direksi dikirim maksimal 24 jam.'])]),
      S.skills('Keahlian', { Administrasi: ['Korespondensi', 'Notulensi', 'Manajemen arsip'], Bahasa: ['Indonesia', 'Inggris'], Alat: ['Microsoft 365', 'Google Workspace'] }),
      S.cred('Sertifikasi', [cred('Microsoft Office Specialist Word & Excel', 'Microsoft', 2024), cred('TOEIC 820', 'Lembaga resmi ujian', 2024)]),
    ],
  }),

  T('psikologi-pendidikan', K, 'Psikologi (Pendidikan & Perkembangan)', 'komunitas-ungu', 'Tumbuh', 'Asesmen belajar, program sekolah, dan riset perkembangan.', {
    person: person('Kartika Putri Ayuningtyas, S.Psi.', 'Sarjana psikologi, minat pendidikan anak', { univ: 'Universitas Airlangga', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk asisten psikolog sekolah atau lembaga pendidikan' },
      'Saya membantu sekolah memahami cara murid belajar, bukan sekadar nilai mereka. Program yang saya susun menekankan kebiasaan belajar dan kesejahteraan emosional siswa.'),
    highlights: hl(['164', 'siswa ikut program'], ['8', 'sesi psikoedukasi'], ['α 0,86', 'reliabilitas skala'], ['2', 'sekolah mitra']),
    sections: [
      S.proj('Program & riset', [
        proj('Program "Belajar Cara Belajar" kelas 7', '2024', 'Penyusun & fasilitator', 'Delapan sesi tentang perencanaan belajar, mengelola cemas ujian, dan meminta bantuan.', 'Skor regulasi diri naik signifikan dibanding kelas pembanding.'),
        proj('Dukungan orang tua dan motivasi belajar', '2024', 'Skripsi', 'Survei 312 siswa SMP dengan analisis regresi.', 'Dukungan otonomi orang tua memprediksi motivasi intrinsik.'),
      ]),
      S.text('Catatan etika', ['Semua kegiatan dilakukan di bawah supervisi psikolog. Data siswa dianonimkan dan hanya dilaporkan dalam bentuk kelompok.']),
    ],
  }),
];
