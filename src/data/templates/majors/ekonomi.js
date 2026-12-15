import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'ekonomi';

export default [
  T('akuntansi', K, 'Akuntansi', 'metrik-navy', 'Neraca', 'Audit, laporan keuangan, dan sertifikasi dengan angka yang rapi.', {
    person: person('Felicia Tanujaya, S.Ak.', 'Auditor junior', { univ: 'Universitas Kristen Petra', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk auditor atau staf akuntansi' },
      'Saya menikmati pekerjaan yang harus seimbang sampai rupiah terakhir. Magang di kantor akuntan publik memberi saya pengalaman vouching, rekonsiliasi, dan kertas kerja audit untuk tiga klien.'),
    highlights: hl(['3', 'klien audit (magang)'], ['1.200+', 'transaksi diuji'], ['Brevet A&B', 'pajak'], ['3,71', 'IPK']),
    sections: [
      S.exp('Pengalaman', [
        exp('Jan–Jun 2024', 'Auditor magang', 'Kantor akuntan publik, Surabaya', ['Vouching dan tracing 1.200 transaksi penjualan dan pembelian untuk 3 klien manufaktur.', 'Menyusun kertas kerja kas, piutang, dan konfirmasi bank.']),
        exp('2023', 'Asisten laboratorium', 'Lab akuntansi', ['Membimbing praktikum siklus akuntansi dengan perangkat lunak akuntansi.']),
      ]),
      S.proj('Proyek', [proj('Laporan keuangan UMKM katering', '2023', 'Pengabdian', 'Menyusun pencatatan kas harian dan laporan laba rugi sesuai SAK EMKM.', 'UMKM berhasil mengajukan pembiayaan bank dengan laporan tersebut.', { specs: [['Standar', 'SAK EMKM'], ['Alat', 'Excel, aplikasi kasir']] })]),
      S.cred('Sertifikasi', [cred('Brevet Pajak A & B', 'Lembaga pelatihan pajak', 2024), cred('Certified Accounting Technician (dalam proses)', 'Ikatan akuntan', 2025)]),
      S.skills('Keahlian', { Akuntansi: ['PSAK', 'Audit substantif', 'Rekonsiliasi'], Alat: ['Excel lanjut', 'Accurate', 'SAP dasar'] }),
    ],
  }),

  T('manajemen', K, 'Manajemen', 'swiss-hijau', 'Strategi', 'Proyek bisnis, kepemimpinan, dan hasil yang terukur.', {
    person: person('Kevin Saputra, S.M.', 'Management trainee, minat pemasaran dan operasional', { univ: 'Universitas Airlangga', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk management trainee' },
      'Saya suka masalah bisnis yang bisa diuji di lapangan: harga, kanal penjualan, dan cara tim bekerja. Usaha minuman kecil yang saya jalankan bersama teman mengajarkan lebih banyak daripada studi kasus mana pun.'),
    highlights: hl(['Rp420 jt', 'omzet usaha minuman 2024'], ['3', 'gerai'], ['14', 'karyawan paruh waktu'], ['Finalis', 'kompetisi studi kasus nasional']),
    sections: [
      S.exp('Pengalaman', [
        exp('2022–sekarang', 'Pendiri bersama', 'Usaha minuman teh lokal', ['Membuka 3 gerai kecil dekat kampus; menyusun SOP, jadwal, dan pelatihan 14 karyawan.', 'Menekan HPP dari 46% ke 38% dengan negosiasi pemasok.']),
        exp('Jul–Sep 2024', 'Magang marketing', 'Perusahaan FMCG, Surabaya', ['Analisis penjualan per outlet dan evaluasi program diskon.']),
      ]),
      S.proj('Studi kasus', [proj('Strategi masuk pasar kota kedua', '2024', 'Ketua tim', 'Analisis pasar, uji harga, dan proyeksi arus kas untuk ekspansi usaha.', 'Finalis kompetisi studi kasus tingkat nasional.')]),
      S.skills('Keahlian', { Bisnis: ['Analisis pasar', 'Penetapan harga', 'Manajemen tim'], Alat: ['Excel', 'Looker Studio', 'Canva'] }),
    ],
  }),

  T('ekonomi-pembangunan', K, 'Ekonomi Pembangunan', 'metrik-zamrud', 'Indikator', 'Riset ekonomi, analisis data, dan ringkasan kebijakan.', {
    person: person('Arief Rahman Hakim, S.E.', 'Ekonom muda', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk riset kebijakan atau analis ekonomi' },
      'Saya meneliti dampak program pemerintah dengan data, bukan dugaan. Skripsi saya mengukur dampak dana desa pada akses air bersih dengan data panel desa.'),
    highlights: hl(['74.000', 'observasi desa-tahun'], ['+4,2 pp', 'dampak akses air bersih'], ['Stata & R', 'alat'], ['2', 'policy brief']),
    sections: [
      S.proj('Riset', [proj('Dana desa dan akses air bersih', '2024', 'Skripsi', 'Data panel desa 2015–2021 dengan estimasi difference-in-differences berdasarkan besaran alokasi.', 'Desa dengan alokasi lebih besar meningkatkan akses air bersih 4,2 poin persentase.', { specs: [['Metode', 'DiD, fixed effects'], ['Data', 'Podes, data alokasi dana desa']] })]),
      S.table('Hasil estimasi utama', ['Model', 'Koefisien', 'Galat baku'], [
        ['FE dasar', '0,051', '(0,012)'],
        ['DiD + kontrol', '0,042', '(0,011)'],
        ['DiD + tren provinsi', '0,039', '(0,013)'],
      ]),
      S.exp('Pengalaman', [exp('2024', 'Asisten peneliti', 'Pusat studi ekonomi kerakyatan', ['Pembersihan data survei dan regresi untuk laporan ketimpangan.'])]),
      S.pub('Tulisan', [pub('Hakim AR. Apakah dana desa mengalir ke air bersih?', 'Ringkasan kebijakan, pusat studi', 2024)]),
    ],
  }),

  T('ekonomi-syariah', K, 'Ekonomi / Perbankan Syariah', 'akademik-hijau', 'Akad', 'Keuangan syariah, produk, dan riset yang akurat.', {
    person: person('Nurul Fadhilah, S.E.', 'Analis keuangan syariah', { univ: 'Universitas Islam Indonesia', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk bank syariah atau lembaga zakat' },
      'Saya tertarik pada bagaimana prinsip syariah dijalankan dengan rapi di produk keuangan sehari-hari. Magang saya di bank syariah dan lembaga zakat memberi gambaran dari dua sisi: pembiayaan dan penyaluran.'),
    highlights: hl(['86', 'berkas pembiayaan dianalisis'], ['1.240', 'mustahik dalam basis data'], ['Sertifikat', 'Ahli Syariah Dasar (pelatihan)'], ['1', 'publikasi']),
    sections: [
      S.exp('Pengalaman', [
        exp('Jan–Mar 2024', 'Magang analis pembiayaan', 'Bank syariah, Yogyakarta', ['Analisis kelayakan 86 berkas pembiayaan murabahah dan musyarakah UMKM.']),
        exp('Jul–Agu 2023', 'Magang', 'Lembaga amil zakat', ['Pembaruan basis data mustahik dan survei kelayakan penerima.']),
      ]),
      S.proj('Riset', [proj('Pembiayaan musyarakah mutanaqisah untuk rumah', '2024', 'Skripsi', 'Perbandingan biaya total dan persepsi nasabah terhadap KPR murabahah.', 'Nasabah menilai skema bagi hasil lebih adil, namun prosesnya perlu dijelaskan lebih jelas.')]),
      S.pub('Publikasi', [pub('Fadhilah N. Persepsi nasabah terhadap pembiayaan rumah berbasis musyarakah.', 'Jurnal ekonomi syariah mahasiswa', 2025)]),
    ],
  }),

  T('keuangan-perbankan', K, 'Keuangan & Perbankan', 'metrik-anggur', 'Portofolio', 'Analisis keuangan, valuasi, dan pengalaman perbankan.', {
    person: person('Jonathan Wiradinata, S.E.', 'Analis keuangan', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk analis kredit atau equity research' },
      'Saya membangun model keuangan dari laporan tahunan dan membandingkannya dengan harga pasar. Pengalaman saya di analisis kredit korporasi dan klub investasi kampus.'),
    highlights: hl(['12', 'perusahaan divaluasi'], ['WMI', 'lisensi wakil manajer investasi'], ['CFA L1', 'kandidat'], ['Juara 3', 'kompetisi riset saham']),
    sections: [
      S.exp('Pengalaman', [exp('Jul–Des 2024', 'Credit analyst intern', 'Bank umum, Jakarta', ['Analisis rasio dan proyeksi arus kas 14 debitur korporasi menengah.'])]),
      S.proj('Riset', [proj('Valuasi emiten semen', '2024', 'Kompetisi riset saham', 'Model DCF dan relatif dengan skenario harga batu bara.', 'Rekomendasi beli dengan target harga 18% di atas pasar; juara 3.', { specs: [['Metode', 'DCF, EV/EBITDA'], ['Alat', 'Excel, Bloomberg (lab)']] })]),
      S.table('Ringkasan valuasi', ['Skenario', 'Nilai wajar/saham', 'Potensi'], [
        ['Pesimis', 'Rp6.400', '−4%'],
        ['Dasar', 'Rp7.850', '+18%'],
        ['Optimis', 'Rp9.100', '+37%'],
      ], { note: 'Contoh latihan valuasi, bukan rekomendasi investasi.' }),
      S.cred('Sertifikasi', [cred('Wakil Manajer Investasi', 'OJK', 2024), cred('CFA Level I (kandidat)', 'CFA Institute', 2025)]),
    ],
  }),

  T('bisnis-digital', K, 'Bisnis Digital / E-commerce', 'terminal-ungu', 'Funnel', 'Growth, kampanye digital, dan data penjualan.', {
    person: person('Salsa Bella Kurniawan, S.Bns.', 'Digital marketer', { univ: 'Universitas Telkom', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk growth atau performance marketer' },
      'Saya mengelola toko daring brand lokal dari 0 sampai seribu pesanan per bulan. Setiap kampanye saya ukur dari biaya per pembelian, bukan jumlah like.'),
    highlights: hl(['1.050', 'pesanan/bulan puncak'], ['ROAS 4,6', 'kampanye iklan'], ['−32%', 'biaya per akuisisi'], ['3', 'marketplace dikelola']),
    sections: [
      S.proj('Proyek', [
        proj('Toko daring brand sandal lokal', '2023–2024', 'Pengelola e-commerce', 'Optimasi listing, foto produk, dan iklan di 3 marketplace serta media sosial.', 'Dari 120 ke 1.050 pesanan per bulan dalam 9 bulan.', { tags: ['Marketplace ads', 'Meta Ads', 'GA4'] }),
        proj('Uji A/B halaman produk', '2024', 'Analis', 'Pengujian 4 varian foto utama dan judul.', 'Konversi naik dari 2,1% ke 3,4%.', { tags: ['A/B test', 'Looker Studio'] }),
      ]),
      S.table('Funnel bulanan (rata-rata)', ['Tahap', 'Jumlah', 'Konversi'], [
        ['Kunjungan', '31.200', '—'],
        ['Masuk keranjang', '2.340', '7,5%'],
        ['Checkout', '1.130', '48%'],
        ['Pesanan dibayar', '1.050', '93%'],
      ]),
      S.cred('Sertifikasi', [cred('Google Ads Search', 'Google', 2024), cred('Meta Certified Digital Marketing Associate', 'Meta', 2024)]),
    ],
  }),

  T('administrasi-bisnis', K, 'Administrasi Bisnis / Niaga', 'swiss-merah', 'Operasi', 'Administrasi, operasional, dan pengembangan bisnis.', {
    person: person('Dewa Ayu Paramitha, S.A.B.', 'Business development associate', { univ: 'Universitas Brawijaya', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk business development atau operasional' },
      'Saya membantu usaha kecil merapikan administrasi sebelum mereka berkembang: kontrak pemasok, alur pesanan, dan laporan mingguan. Rapi di belakang membuat penjualan di depan lebih mudah.'),
    highlights: hl(['18', 'mitra pemasok baru'], ['−50%', 'waktu proses pesanan'], ['2', 'SOP disusun'], ['TOEIC 860', 'bahasa Inggris']),
    sections: [
      S.exp('Pengalaman', [exp('Jan–Jun 2024', 'Business development intern', 'Perusahaan distribusi makanan, Malang', ['Menjajaki 40 calon mitra; 18 menandatangani kerja sama.', 'Menyusun SOP pesanan dari WhatsApp ke lembar kerja bersama.'])]),
      S.proj('Proyek', [proj('Digitalisasi pesanan grosir', '2024', 'Penanggung jawab', 'Form pesanan, konfirmasi otomatis, dan rekap harian.', 'Waktu proses pesanan turun 50%; salah kirim berkurang.')]),
      S.skills('Keahlian', { Bisnis: ['Negosiasi', 'Penyusunan proposal kerja sama', 'SOP'], Alat: ['Google Workspace', 'Notion', 'Excel'] }),
    ],
  }),

  T('perpajakan', K, 'Perpajakan', 'blueprint-kertas', 'SPT', 'Kepatuhan pajak, perhitungan, dan konsultasi.', {
    person: person('Fikri Hanafi, S.Ak.', 'Staf pajak', { univ: 'Politeknik Keuangan Negara STAN', year: 'Lulus 2025', loc: 'Tangerang Selatan', status: 'Terbuka untuk konsultan pajak atau staf pajak perusahaan' },
      'Saya menghitung, melaporkan, dan menjelaskan pajak dalam bahasa yang dimengerti pemilik usaha. Relawan pajak membuat saya terbiasa melayani puluhan wajib pajak dalam sehari.'),
    highlights: hl(['140', 'SPT dibantu (relawan)'], ['Brevet A & B', 'sertifikat'], ['36', 'klien UMKM magang'], ['Coretax', 'sistem']),
    sections: [
      S.exp('Pengalaman', [
        exp('Feb–Mar 2024', 'Relawan pajak', 'Program relawan pajak', ['Membantu 140 wajib pajak orang pribadi melaporkan SPT Tahunan.']),
        exp('Jul–Des 2024', 'Staf magang', 'Kantor konsultan pajak', ['Perhitungan PPh 21, PPh Final UMKM, dan PPN masa untuk 36 klien.']),
      ]),
      S.table('Contoh perhitungan PPh Final UMKM (fiktif)', ['Bulan', 'Peredaran bruto', 'Tarif', 'PPh terutang'], [
        ['Januari', 'Rp48.000.000', '0,5%', 'Rp240.000'],
        ['Februari', 'Rp52.500.000', '0,5%', 'Rp262.500'],
        ['Maret', 'Rp61.200.000', '0,5%', 'Rp306.000'],
      ]),
      S.cred('Sertifikasi', [cred('Brevet Pajak A & B', 'Lembaga pelatihan pajak', 2024)]),
    ],
  }),

  T('pariwisata', K, 'Pariwisata & Perhotelan', 'studio-terakota', 'Tamu', 'Pengalaman hotel, perjalanan wisata, dan layanan tamu.', {
    person: person('I Gede Arya Wiguna, S.Tr.Par.', 'Hospitality professional', { univ: 'Politeknik Pariwisata Bali', year: 'Lulus 2025', loc: 'Badung', status: 'Terbuka untuk front office atau guest relations' },
      'Saya menyambut tamu dari berbagai negara di meja depan resor selama enam bulan. Bagi saya, layanan yang baik adalah mengingat nama tamu dan kebutuhannya sebelum ia memintanya.'),
    sections: [
      S.works('Pengalaman pilihan', [
        { title: 'Front office trainee', year: 2024, medium: 'Resor bintang lima, 6 bulan', place: 'Nusa Dua', note: 'Check-in rata-rata 120 tamu per hari; skor ulasan menyebut nama saya 14 kali.', role: 'Trainee' },
        { title: 'Paket wisata desa adat', year: 2023, medium: 'Perancangan itinerary', place: 'Kabupaten Bangli', note: 'Disusun bersama pengelola desa, dengan aturan kunjungan yang mereka tetapkan.', role: 'Perancang' },
        { title: 'Pemandu wisata budaya', year: 2023, medium: 'Paruh waktu', place: 'Ubud', note: 'Memandu tur berbahasa Inggris dan Jepang dasar.', role: 'Pemandu' },
      ]),
      S.skills('Keahlian', { Layanan: ['Front office', 'Penanganan keluhan', 'Upselling'], Sistem: ['Opera PMS', 'Channel manager'], Bahasa: ['Inggris', 'Jepang dasar', 'Bali'] }),
      S.cred('Sertifikasi', [cred('Kompetensi kantor depan', 'Lembaga sertifikasi profesi pariwisata', 2024)]),
    ],
  }),

  T('logistik', K, 'Logistik & Rantai Pasok', 'blueprint-tembaga', 'Gudang', 'Perencanaan persediaan, gudang, dan distribusi.', {
    person: person('Hendri Saputra, S.Log.', 'Analis rantai pasok', { univ: 'Universitas Logistik dan Bisnis Internasional', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk supply chain analyst' },
      'Saya mengurangi barang yang menumpuk dan barang yang habis di saat yang sama. Proyek magang saya mengatur ulang tata letak gudang dan aturan pemesanan ulang untuk distributor.'),
    highlights: hl(['−27%', 'persediaan rata-rata'], ['98,1%', 'tingkat pemenuhan pesanan'], ['−18%', 'jarak ambil barang'], ['APICS', 'pelatihan']),
    sections: [
      S.proj('Proyek', [proj('Klasifikasi ABC dan titik pesan ulang', '2024', 'Magang', 'Analisis 1.800 SKU, penetapan safety stock berdasarkan variasi permintaan dan lead time.', 'Persediaan turun 27% dengan fill rate naik ke 98,1%.', { specs: [['Metode', 'ABC-XYZ, ROP'], ['Alat', 'Excel, Python']] })]),
      S.table('Klasifikasi SKU', ['Kelas', 'Jumlah SKU', 'Nilai penjualan', 'Kebijakan'], [
        ['A', '210', '78%', 'Tinjauan mingguan'],
        ['B', '430', '16%', 'Tinjauan dua mingguan'],
        ['C', '1.160', '6%', 'Pesan saat habis'],
      ]),
      S.exp('Pengalaman', [exp('Jan–Jun 2024', 'Magang gudang', 'Distributor barang konsumsi, Bandung', ['Relayout rak berdasarkan frekuensi ambil; jarak ambil turun 18%.'])]),
    ],
  }),

  T('kewirausahaan', K, 'Kewirausahaan', 'komunitas-jingga', 'Usaha Kecil', 'Cerita usaha, angka penjualan, dan pelajaran yang jujur.', {
    person: person('Putri Ramadhani, S.E.', 'Pendiri usaha camilan lokal', { univ: 'Universitas Negeri Padang', year: 'Lulus 2025', loc: 'Padang', status: 'Mengembangkan usaha dan terbuka untuk kemitraan' },
      'Saya memulai usaha keripik dari dapur kos dengan modal Rp1,5 juta. Tiga tahun kemudian usaha ini punya 6 karyawan dari kampung sekitar dan dijual di 40 toko oleh-oleh.'),
    highlights: hl(['40', 'toko mitra'], ['6', 'karyawan'], ['Rp38 jt', 'omzet bulanan rata-rata'], ['PIRT & halal', 'izin']),
    sections: [
      S.text('Cerita usaha', ['Kami gagal dua kali: kemasan bocor di perjalanan dan harga terlalu murah untuk menutup biaya. Dari situ saya belajar menghitung HPP dengan jujur dan menguji kemasan sebelum mengirim ke luar kota.']),
      S.table('Perkembangan', ['Tahun', 'Toko mitra', 'Omzet/bulan', 'Karyawan'], [
        ['2022', '6', 'Rp4 jt', '0'],
        ['2023', '18', 'Rp16 jt', '3'],
        ['2024', '40', 'Rp38 jt', '6'],
      ]),
      S.cred('Program', [cred('Inkubator wirausaha kampus', 'Universitas', 2023), cred('Sertifikat halal', 'Lembaga berwenang', 2024)]),
    ],
  }),
];
