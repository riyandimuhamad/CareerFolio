import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'bahasa';

export default [
  T('sastra-prancis', K, 'Bahasa & Sastra Prancis', 'editorial-bata', 'Traduction', 'Kemampuan bahasa, penerjemahan, dan pengalaman lintas budaya.', {
    person: person('Alya Rahmania, S.Hum.', 'Penerjemah bahasa Prancis', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk penerjemah, pemandu, atau staf lembaga budaya' },
      'Saya menerjemahkan dari bahasa Prancis untuk festival film dan lembaga budaya. Satu semester di Lyon membuat saya paham bahwa bahasa sehari-hari jauh lebih cepat daripada buku teks.'),
    highlights: hl(['DELF B2', 'sertifikat'], ['1 semester', 'pertukaran di Prancis'], ['6', 'film disubtitle'], ['40.000', 'kata diterjemahkan']),
    sections: [
      S.table('Portofolio terjemahan', ['Jenis', 'Arah', 'Volume'], [
        ['Subtitle film pendek', 'FR → ID', '6 film'],
        ['Katalog pameran', 'FR → ID', '12.000 kata'],
        ['Dokumen beasiswa', 'ID → FR', '28.000 kata'],
      ]),
      S.exp('Pengalaman', [exp('2024', 'Asisten program budaya (magang)', 'Lembaga kebudayaan Prancis, Jakarta', ['Penerjemahan materi acara dan pendampingan tamu.'])]),
      S.cred('Sertifikasi', [cred('DELF B2', 'France Éducation international', 2024)]),
    ],
  }),

  T('sastra-jerman', K, 'Bahasa & Sastra Jerman', 'swiss-merah', 'Wörter', 'Bahasa Jerman, penerjemahan teknis, dan pengajaran.', {
    person: person('Bagas Prasetya, S.S.', 'Penerjemah dan pengajar bahasa Jerman', { univ: 'Universitas Negeri Malang', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk penerjemah teknis atau pengajar persiapan studi' },
      'Saya mengajar bahasa Jerman untuk calon perawat dan mahasiswa yang akan berangkat ke Jerman, sekaligus menerjemahkan manual mesin. Dua pekerjaan itu melatih saya pada ketepatan istilah.'),
    highlights: hl(['Goethe B2', 'sertifikat'], ['48', 'peserta kursus diajar'], ['3', 'manual teknis diterjemahkan'], ['A1–B1', 'kelas yang diajar']),
    sections: [
      S.exp('Pengalaman', [
        exp('2023–2025', 'Pengajar bahasa Jerman', 'Lembaga kursus persiapan kerja ke Jerman', ['Kelas A1–B1 untuk 48 peserta; 31 lulus ujian A2/B1.']),
        exp('2024', 'Penerjemah lepas', 'Distributor mesin industri', ['Manual pengoperasian dan perawatan DE → ID.']),
      ]),
      S.cred('Sertifikasi', [cred('Goethe-Zertifikat B2', 'Goethe-Institut', 2024)]),
    ],
  }),

  T('sastra-mandarin', K, 'Bahasa & Kebudayaan Tionghoa (Mandarin)', 'akademik-merah', 'Hanzi', 'Bahasa Mandarin, penerjemahan bisnis, dan pengalaman studi.', {
    person: person('Jessica Lim, S.S.', 'Penerjemah dan juru bahasa Mandarin', { univ: 'Universitas Bina Nusantara', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk penerjemah atau staf perusahaan perdagangan' },
      'Saya menjembatani rapat antara pemasok di Tiongkok dan pembeli di Indonesia, termasuk soal yang tidak tertulis: cara menolak dengan sopan dan kapan harus menunggu jawaban.'),
    highlights: hl(['HSK 5', 'sertifikat'], ['1 tahun', 'studi bahasa di Tiongkok'], ['60 jam', 'juru bahasa rapat'], ['24', 'kontrak diterjemahkan']),
    sections: [
      S.exp('Pengalaman', [
        exp('2023–2024', 'Mahasiswa program bahasa', 'Universitas di Guangzhou', ['Kelas bahasa tingkat lanjut dan magang singkat di kantor perdagangan.']),
        exp('2024', 'Juru bahasa magang', 'Perusahaan impor peralatan', ['Juru bahasa rapat daring dan penerjemahan 24 kontrak pembelian.']),
      ]),
      S.cred('Sertifikasi', [cred('HSK 5', 'Lembaga resmi ujian bahasa Mandarin', 2024)]),
      S.skills('Bahasa', { Bahasa: ['Mandarin (HSK 5)', 'Inggris', 'Indonesia'], Lain: ['Terjemahan dokumen dagang', 'Juru bahasa konsekutif'] }),
    ],
  }),

  T('sastra-belanda', K, 'Bahasa & Budaya Belanda', 'editorial-krem', 'Archief', 'Membaca arsip, penerjemahan, dan riset sejarah.', {
    person: person('Daniel Siregar, S.Hum.', 'Penerjemah arsip berbahasa Belanda', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk arsip, museum, atau riset sejarah' },
      'Saya membaca surat dan laporan berbahasa Belanda abad ke-19 untuk peneliti dan keluarga yang menelusuri sejarahnya. Tulisan tangan lama adalah teka-teki yang saya senangi.'),
    highlights: hl(['CNaVT B2', 'sertifikat'], ['320', 'halaman arsip ditranskripsi'], ['2', 'proyek riset sejarah'], ['Paleografi', 'tulisan tangan lama']),
    sections: [
      S.proj('Pekerjaan', [proj('Transkripsi dan terjemahan laporan perkebunan', '2024', 'Asisten peneliti', 'Transkripsi 320 halaman laporan tulisan tangan dan terjemahan ringkas untuk peneliti sejarah agraria.', 'Diserahkan sebagai lampiran riset dan diarsipkan di lembaga.')]),
      S.cred('Sertifikasi', [cred('CNaVT Profiel Professionele Taalvaardigheid (B2)', 'Lembaga resmi ujian bahasa Belanda', 2024)]),
      S.skills('Keahlian', { Bahasa: ['Belanda (B2)', 'Belanda lama (membaca)'], Riset: ['Paleografi', 'Transkripsi arsip'] }),
    ],
  }),

  T('sastra-rusia', K, 'Bahasa & Sastra Rusia', 'swiss-biru', 'Кириллица', 'Bahasa Rusia, penerjemahan, dan pemanduan.', {
    person: person('Anastasia Putri Wulandari, S.Hum.', 'Penerjemah bahasa Rusia', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk penerjemah atau pemandu wisata' },
      'Saya memandu wisatawan berbahasa Rusia di Bali saat liburan semester dan menerjemahkan dokumen akademik. Membaca sastra Rusia klasik dalam bahasa aslinya tetap menjadi kegemaran saya.'),
    highlights: hl(['TORFL B2', 'sertifikat'], ['2 musim', 'pemandu wisata'], ['18', 'dokumen akademik diterjemahkan'], ['1', 'kajian sastra']),
    sections: [
      S.exp('Pengalaman', [exp('2023–2024', 'Pemandu wisata berbahasa Rusia', 'Biro perjalanan, Bali', ['Memandu tur budaya dan alam untuk rombongan 10–20 orang.'])]),
      S.proj('Kajian', [proj('Tokoh perempuan dalam cerpen Rusia abad ke-19', '2024', 'Skripsi', 'Analisis lima cerpen dengan pendekatan kritik sastra feminis.', 'Menunjukkan pola suara perempuan yang dibungkam oleh narator laki-laki.')]),
      S.cred('Sertifikasi', [cred('TORFL tingkat B2', 'Lembaga resmi ujian bahasa Rusia', 2024)]),
    ],
  }),

  T('sastra-sunda', K, 'Bahasa & Sastra Sunda', 'komunitas-zaitun', 'Aksara Sunda', 'Pengajaran, penulisan, dan pelestarian bahasa Sunda.', {
    person: person('Dede Rosita, S.Pd.', 'Penulis dan pengajar bahasa Sunda', { univ: 'Universitas Pendidikan Indonesia', year: 'Lulus 2025', loc: 'Sumedang', status: 'Terbuka untuk guru bahasa Sunda atau media berbahasa daerah' },
      'Saya menulis carpon (cerita pendek berbahasa Sunda) dan mengajar aksara Sunda di sanggar desa. Saya belajar banyak dari para sesepuh dan guru yang lebih dulu menjaga bahasa ini.'),
    sections: [
      S.works('Karya', [
        { title: 'Carpon "Hujan di Pasar Cimalaka"', year: 2024, medium: 'Cerpen berbahasa Sunda', place: 'Majalah berbahasa Sunda' },
        { title: 'Kelas aksara Sunda untuk anak', year: 2024, medium: '12 pertemuan, 20 anak', place: 'Sanggar desa', role: 'Pengajar' },
        { title: 'Kamus kecil istilah pertanian Sunda', year: 2023, medium: '300 entri', place: 'Proyek KKN', note: 'Dihimpun bersama petani dan sesepuh desa.', role: 'Penyusun' },
      ]),
      S.exp('Pengalaman', [exp('2024', 'Guru praktikan bahasa Sunda', 'SMP negeri, Sumedang', ['Mengajar kelas VIII materi pupuh dan carpon.'])]),
    ],
  }),
];
