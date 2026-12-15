import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'ekonomi';

export default [
  T('bisnis-internasional', K, 'Bisnis Internasional', 'editorial-navy', 'Ekspor', 'Riset pasar luar negeri, dokumen ekspor, dan negosiasi.', {
    person: person('Vanessa Tjahjadi, S.M.', 'Export development associate', { univ: 'Universitas Prasetiya Mulya', year: 'Lulus 2025', loc: 'Tangerang', status: 'Terbuka untuk export/import atau business development' },
      'Saya membantu UMKM mengirim produk pertamanya ke luar negeri: riset pasar, menyiapkan dokumen, dan menghitung harga sampai di pelabuhan tujuan. Kesalahan kecil di kode HS bisa menahan kontainer berminggu-minggu.'),
    highlights: hl(['2', 'pengiriman ekspor perdana'], ['1 × 20 ft', 'kontainer kopi ke Jepang'], ['Incoterms', 'FOB & CIF'], ['IELTS 7.0', 'skor']),
    sections: [
      S.proj('Proyek', [proj('Ekspor perdana kopi koperasi petani', '2024', 'Pendamping ekspor (magang)', 'Riset standar pembeli, sampel, perhitungan harga FOB, dan dokumen: invoice, packing list, sertifikat asal.', 'Satu kontainer 20 kaki terkirim ke Jepang; repeat order 3 bulan kemudian.', { specs: [['Incoterm', 'FOB Tanjung Priok'], ['Dokumen', 'SKA, fitosanitari, invoice']] })]),
      S.exp('Magang', [exp('2024', 'Magang', 'Lembaga pendamping ekspor UMKM', ['Riset pasar 6 negara dan penyusunan profil produk berbahasa Inggris.'])]),
      S.cred('Sertifikasi', [cred('Ekspor impor dasar', 'Lembaga pelatihan perdagangan', 2024), cred('IELTS 7.0', 'Lembaga resmi ujian', 2024)]),
    ],
  }),

  T('manajemen-sdm', K, 'Manajemen Sumber Daya Manusia', 'komunitas-toska', 'Orang', 'Rekrutmen, pengembangan karyawan, dan data SDM.', {
    person: person('Wahyu Kurniawan, S.M.', 'HR generalist', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk HR generalist atau talent acquisition' },
      'Saya percaya proses rekrutmen yang baik terasa adil bagi pelamar yang tidak diterima sekalipun. Magang saya merapikan alur rekrutmen dan menyusun survei keterikatan karyawan pabrik.'),
    highlights: hl(['−9 hari', 'waktu rekrutmen'], ['620', 'responden survei karyawan'], ['42', 'posisi direkrut (magang)'], ['BNSP', 'sertifikat HR']),
    sections: [
      S.proj('Proyek', [
        proj('Penyederhanaan alur rekrutmen operator', '2024', 'Magang HR', 'Penjadwalan tes kelompok, wawancara terstruktur, dan pemberitahuan hasil untuk semua pelamar.', 'Waktu rekrutmen dari 21 menjadi 12 hari.'),
        proj('Survei keterikatan karyawan', '2024', 'Analis', 'Kuesioner 620 karyawan dan diskusi kelompok di 3 lini produksi.', 'Rekomendasi jadwal shift dan program mentor diterima manajemen.'),
      ]),
      S.cred('Sertifikasi', [cred('Staf SDM', 'BNSP', 2024)]),
      S.skills('Keahlian', { SDM: ['Rekrutmen', 'Wawancara berbasis kompetensi', 'Payroll dasar'], Alat: ['Excel', 'HRIS', 'Google Forms'] }),
    ],
  }),

  T('manajemen-pemasaran', K, 'Manajemen Pemasaran', 'studio-merah', 'Merek', 'Riset konsumen, strategi merek, dan peluncuran produk.', {
    person: person('Karina Amelia, S.M.', 'Brand associate', { univ: 'Universitas Airlangga', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk brand atau marketing associate' },
      'Saya menyukai riset konsumen yang dilakukan di warung, bukan hanya di survei daring. Proyek terbaik saya mengubah kemasan dan pesan sebuah merek camilan lokal agar dilirik pembeli muda.'),
    sections: [
      S.works('Proyek pilihan', [
        { title: 'Reposisi merek camilan lokal', year: 2024, medium: 'Riset konsumen, kemasan, kampanye peluncuran', place: 'Magang marketing', note: 'Penjualan di minimarket uji naik 37% dalam 2 bulan.', role: 'Brand associate' },
        { title: 'Studi perilaku belanja di pasar tradisional', year: 2024, medium: 'Observasi & wawancara 60 pembeli', place: 'Skripsi', role: 'Peneliti' },
        { title: 'Peluncuran produk kompetisi studi kasus', year: 2023, medium: 'Strategi go-to-market', place: 'Kompetisi nasional', note: 'Juara 2.', role: 'Ketua tim' },
      ]),
      S.skills('Keahlian', { Pemasaran: ['Riset konsumen', 'Brand positioning', 'Peluncuran produk'], Alat: ['Excel', 'Meta Ads', 'Canva'] }),
    ],
  }),

  T('asuransi', K, 'Asuransi & Manajemen Risiko', 'metrik-anggur', 'Klaim', 'Underwriting, klaim, dan manajemen risiko.', {
    person: person('Hendrik Saputra, S.E.', 'Underwriter muda', { univ: 'Universitas Trisakti', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk underwriter atau analis klaim' },
      'Saya menilai risiko sebelum perusahaan menjanjikan perlindungan. Magang di asuransi umum memberi saya pengalaman survei risiko gudang dan analisis klaim kebakaran.'),
    highlights: hl(['48', 'polis dianalisis'], ['12', 'survei risiko gudang'], ['AAAIK', 'ujian dasar lulus'], ['Loss ratio', 'analisis portofolio']),
    sections: [
      S.exp('Magang', [exp('2024', 'Underwriting intern', 'Perusahaan asuransi umum', ['Survei risiko 12 gudang dan penyusunan laporan rekomendasi perbaikan proteksi kebakaran.', 'Analisis 48 polis harta benda untuk perpanjangan.'])]),
      S.proj('Analisis', [proj('Loss ratio portofolio asuransi kendaraan', '2024', 'Skripsi', 'Analisis klaim 3 tahun per wilayah dan jenis kendaraan.', 'Rekomendasi penyesuaian tarif di 2 wilayah dengan loss ratio di atas 70%.')]),
      S.cred('Sertifikasi', [cred('Ujian dasar asuransi kerugian', 'Asosiasi ahli asuransi', 2024)]),
    ],
  }),

  T('akuntansi-sektor-publik', K, 'Akuntansi Sektor Publik / Pemerintahan', 'swiss-hijau', 'Laporan Keuangan Daerah', 'Akuntansi pemerintahan, BUMDes, dan audit sektor publik.', {
    person: person('Annisa Rahmah, S.Ak.', 'Akuntan sektor publik', { univ: 'Universitas Andalas', year: 'Lulus 2025', loc: 'Padang', status: 'Terbuka untuk CPNS, BUMDes, atau auditor sektor publik' },
      'Saya membantu desa dan BUMDes menyusun laporan keuangan yang bisa dipertanggungjawabkan. Pekerjaan ini menuntut ketelitian dan kemampuan menjelaskan angka kepada perangkat desa.'),
    highlights: hl(['6', 'BUMDes didampingi'], ['SAP', 'standar akuntansi pemerintahan'], ['Siskeudes', 'aplikasi'], ['1', 'pedoman ringkas']),
    sections: [
      S.proj('Pekerjaan', [proj('Laporan keuangan BUMDes', '2024', 'Pendamping', 'Penyusunan jurnal, neraca, dan laporan laba rugi untuk 6 BUMDes unit usaha air bersih dan simpan pinjam.', 'Laporan tahunan disahkan dalam musyawarah desa.')]),
      S.exp('Magang', [exp('2024', 'Magang', 'Badan keuangan daerah', ['Rekonsiliasi belanja OPD dan penyiapan bahan laporan keuangan pemerintah daerah.'])]),
      S.skills('Keahlian', { Akuntansi: ['SAP berbasis akrual', 'Akuntansi BUMDes'], Aplikasi: ['Siskeudes', 'Excel'] }),
    ],
  }),

  T('usaha-perjalanan-wisata', K, 'Usaha Perjalanan Wisata', 'lapangan-kopi', 'Itinerary', 'Perancangan tur, operasional perjalanan, dan pemanduan.', {
    person: person('Maria Yasinta Bata, S.Tr.Par.', 'Tour planner', { univ: 'Politeknik Pariwisata NHI Bandung', year: 'Lulus 2025', loc: 'Labuan Bajo', status: 'Terbuka untuk tour operator atau destinasi' },
      'Saya merancang perjalanan yang menghitung segalanya: jam pasang laut, waktu tempuh jalan rusak, dan istirahat untuk rombongan lansia. Tamu senang ketika tidak ada yang terasa terburu-buru.'),
    highlights: hl(['18', 'paket tur dirancang'], ['320', 'tamu ditangani'], ['4,8/5', 'rerata ulasan'], ['Inggris & Italia', 'bahasa']),
    sections: [
      S.table('Contoh itinerary 3 hari (ringkas)', ['Hari', 'Kegiatan', 'Catatan'], [
        ['1', 'Kedatangan, desa tenun, matahari terbenam di bukit', 'Kunjungan desa sesuai aturan kelompok tenun'],
        ['2', 'Kapal ke pulau, snorkeling', 'Berangkat 06.00 mengikuti pasang surut'],
        ['3', 'Gua dan pasar ikan, kepulangan', 'Transfer bandara 3 jam sebelum terbang'],
      ]),
      S.exp('Pengalaman', [exp('2024', 'Tour planner magang', 'Operator tur, Labuan Bajo', ['Menyusun 18 paket dan mengoordinasikan kapal, hotel, dan pemandu lokal.'])]),
      S.cred('Sertifikasi', [cred('Pemandu wisata', 'Lembaga sertifikasi profesi pariwisata', 2024)]),
    ],
  }),

  T('seni-kuliner', K, 'Seni Kuliner / Tata Boga', 'klinis-karang', 'Dapur', 'Menu, teknik memasak, dan pengalaman dapur profesional.', {
    person: person('Rizki Ananda Putra, A.Md.Par.', 'Cook (commis)', { univ: 'Politeknik Pariwisata Bali', year: 'Lulus 2025', loc: 'Badung', status: 'Terbuka untuk commis atau cook di hotel dan restoran' },
      'Saya belajar memasak di dapur nenek di Padang dan di dapur hotel dengan 400 sarapan setiap pagi. Disiplin mise en place dan kebersihan adalah dua hal yang tidak pernah saya tawar.'),
    sections: [
      S.works('Menu & pengalaman', [
        { title: 'Menu degustasi rempah Sumatera', year: 2025, medium: '5 hidangan', place: 'Ujian akhir dapur', note: 'Rendang daging pipi, gulai pakis, dan es tebak dengan sentuhan modern.', role: 'Chef' },
        { title: 'Dapur sarapan hotel 400 tamu', year: 2024, medium: 'Station telur dan mi', place: 'Magang 6 bulan, Nusa Dua', role: 'Commis' },
        { title: 'Lomba memasak tingkat mahasiswa', year: 2024, medium: 'Kategori hidangan utama Nusantara', place: 'Kompetisi nasional', note: 'Medali perak.', role: 'Peserta' },
      ]),
      S.cred('Sertifikasi', [cred('Keamanan pangan & higiene (HACCP dasar)', 'Lembaga pelatihan pariwisata', 2024), cred('Kompetensi cook', 'Lembaga sertifikasi profesi pariwisata', 2025)]),
    ],
  }),

  T('perhotelan', K, 'Manajemen Perhotelan / Divisi Kamar', 'editorial-krem', 'Tata Graha', 'Operasional hotel, tata graha, dan layanan tamu.', {
    person: person('Ni Luh Ayu Kartika, S.Tr.Par.', 'Housekeeping supervisor muda', { univ: 'Politeknik Pariwisata Bali', year: 'Lulus 2025', loc: 'Gianyar', status: 'Terbuka untuk housekeeping atau rooms division' },
      'Saya memeriksa kamar dengan daftar periksa 42 butir dan tahu bahwa tamu paling mengingat hal kecil: bantal yang rapi dan kamar mandi yang benar-benar kering.'),
    highlights: hl(['−11 menit', 'waktu bersih kamar'], ['96%', 'skor inspeksi kamar'], ['6 bulan', 'magang resor'], ['Inggris', 'bahasa kerja']),
    sections: [
      S.exp('Magang', [exp('2024', 'Housekeeping trainee', 'Resor di Ubud', ['Pembersihan dan inspeksi kamar, pengelolaan linen, dan permintaan tamu.', 'Menyusun ulang urutan kerja yang memangkas waktu pembersihan 11 menit per kamar.'])]),
      S.skills('Keahlian', { Operasional: ['Tata graha', 'Inspeksi kamar', 'Manajemen linen'], Sistem: ['Opera PMS'] }),
      S.cred('Sertifikasi', [cred('Kompetensi tata graha', 'Lembaga sertifikasi profesi pariwisata', 2024)]),
    ],
  }),
];
