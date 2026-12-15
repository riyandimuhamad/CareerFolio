import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'pertanian';

export default [
  T('agroteknologi', K, 'Agroteknologi / Agronomi', 'lapangan-padi', 'Petak Uji', 'Percobaan lapangan, data hasil panen, dan pendampingan petani.', {
    person: person('Dimas Arya Pratama, S.P.', 'Agronom, minat budidaya padi dan hortikultura', { univ: 'Institut Pertanian Bogor', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk field agronomist' },
      'Saya menghabiskan dua musim tanam di petak percobaan: menyiapkan lahan, mengukur tinggi tanaman tiap minggu, dan mencatat panen sampai gram terakhir. Senang menjelaskan hasil uji kepada petani dengan bahasa yang mereka pakai sehari-hari.'),
    highlights: hl(['2', 'musim tanam percobaan'], ['48', 'petak uji dikelola'], ['+0,9 t/ha', 'selisih hasil perlakuan terbaik'], ['31', 'petani didampingi']),
    sections: [
      S.proj('Percobaan lapangan', [
        proj('Dosis pupuk kalium pada padi sawah varietas Inpari 32', 'MT I & II 2024', 'Peneliti skripsi', 'Rancangan acak kelompok, 4 dosis KCl × 3 ulangan di lahan petani Desa Cikarawang. Pengamatan jumlah anakan, bobot 1.000 butir, dan gabah kering giling.', 'Dosis 100 kg KCl/ha memberi 6,8 t/ha GKG, naik 0,9 t/ha dari kebiasaan petani.', { specs: [['Rancangan', 'RAK, 3 ulangan'], ['Luas', '12 petak × 20 m²'], ['Analisis', 'ANOVA, uji lanjut DMRT 5%']] }),
        proj('Uji adaptasi cabai rawit di lahan kering', 'Mei–Okt 2023', 'Asisten peneliti', 'Membandingkan 5 galur di lahan tadah hujan dengan mulsa plastik perak-hitam dan irigasi tetes sederhana dari drum.', 'Dua galur bertahan pada kemarau 6 minggu dengan kehilangan hasil di bawah 20%.'),
      ]),
      S.table('Catatan panen MT II 2024', ['Perlakuan', 'Anakan produktif', 'Bobot 1.000 butir', 'GKG (t/ha)'], [
        ['Tanpa KCl', '14,2', '25,1 g', '5,6'],
        ['50 kg/ha', '15,8', '25,9 g', '6,2'],
        ['100 kg/ha', '17,1', '26,4 g', '6,8'],
        ['150 kg/ha', '16,9', '26,2 g', '6,7'],
      ], { note: 'Rata-rata 3 ulangan. Data mentah dan analisis tersedia dalam lampiran skripsi.' }),
      S.exp('Pengalaman', [
        exp('Jul–Agu 2024', 'Magang agronomi', 'Perusahaan benih hortikultura, Jawa Barat', ['Roguing dan seleksi tanaman induk di blok produksi benih tomat.', 'Membantu demplot varietas di 3 kelompok tani.']),
        exp('2023', 'Asisten praktikum Dasar Agronomi', 'Departemen Agronomi dan Hortikultura', ['Membimbing 60 mahasiswa tingkat satu dalam pengukuran pertumbuhan tanaman.']),
      ]),
      S.skills('Keahlian', { Lapangan: ['Rancangan percobaan', 'Pengambilan sampel tanah', 'Pengamatan OPT'], 'Alat & data': ['SPSS', 'R (agricolae)', 'SPAD meter'] }),
    ],
  }),

  T('agribisnis', K, 'Agribisnis', 'metrik-zamrud', 'Rantai Nilai', 'Analisis usaha tani, rantai pasok, dan pemasaran hasil pertanian.', {
    person: person('Sinta Maharani, S.P.', 'Analis agribisnis', { univ: 'Universitas Brawijaya', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk analis rantai pasok atau koperasi tani' },
      'Saya tertarik pada pertanyaan yang sederhana tapi jarang dihitung: dari harga apel di supermarket, berapa yang sampai ke petani? Skripsi dan magang saya berkutat di analisis biaya usaha tani dan margin pemasaran.'),
    highlights: hl(['86', 'petani apel diwawancarai'], ['4', 'saluran pemasaran dipetakan'], ['R/C 1,42', 'usaha tani apel rata-rata'], ['Rp180 jt', 'omzet toko daring koperasi saat magang']),
    sections: [
      S.proj('Analisis', [
        proj('Margin pemasaran apel Batu', '2024', 'Skripsi', 'Survei 86 petani dan 22 pedagang di 4 saluran: tengkulak, pengepul desa, pasar induk, dan pemasok ritel modern.', 'Bagian harga petani tertinggi (58%) di saluran koperasi langsung ke ritel; terendah 31% lewat tengkulak.', { specs: [['Metode', 'Analisis margin & farmer share'], ['Data', 'Primer, Jan–Apr 2024']] }),
        proj('Kelayakan unit sortasi koperasi', '2024', 'Tim magang', 'Menghitung NPV dan payback mesin sortir ukuran sederhana untuk koperasi beranggota 140 petani.', 'Payback 2,6 tahun; rekomendasi diterima rapat anggota tahunan.'),
      ]),
      S.table('Saluran pemasaran apel (ringkas)', ['Saluran', 'Harga di petani', 'Harga konsumen', 'Bagian petani'], [
        ['Petani → tengkulak → pasar', 'Rp5.500/kg', 'Rp17.500/kg', '31%'],
        ['Petani → pengepul → pasar induk', 'Rp7.000/kg', 'Rp18.000/kg', '39%'],
        ['Petani → koperasi → ritel', 'Rp13.000/kg', 'Rp22.500/kg', '58%'],
      ]),
      S.exp('Pengalaman', [
        exp('Jul–Des 2024', 'Magang pemasaran', 'Koperasi petani buah, Kota Batu', ['Membuka toko daring koperasi dan mengelola 140 pesanan pertama.', 'Menyusun daftar harga mingguan berdasarkan grade.']),
      ]),
      S.skills('Keahlian', { Analisis: ['Analisis usaha tani', 'Studi kelayakan', 'Survei & kuesioner'], Alat: ['Excel lanjut', 'Stata', 'Power BI'] }),
    ],
  }),

  T('peternakan', K, 'Peternakan', 'lapangan-tanah', 'Kandang Terukur', 'Manajemen ternak, formulasi ransum, dan catatan produksi.', {
    person: person('Yohanes Bria Nahak, S.Pt.', 'Sarjana peternakan, minat ternak ruminansia', { univ: 'Universitas Nusa Cendana', year: 'Lulus 2025', loc: 'Kupang', status: 'Terbuka untuk supervisor peternakan' },
      'Besar di keluarga peternak sapi di Timor, saya kuliah untuk memahami mengapa sapi di musim kemarau bisa kehilangan bobot begitu banyak. Penelitian saya menguji pakan lokal agar bobot tetap terjaga saat rumput habis.'),
    highlights: hl(['24', 'ekor sapi bali dalam percobaan'], ['+0,21 kg', 'PBBH dengan ransum uji'], ['120', 'hari pengamatan'], ['3', 'kelompok ternak didampingi']),
    sections: [
      S.proj('Penelitian', [
        proj('Pakan daun lamtoro dan putak untuk sapi bali di musim kemarau', '2024', 'Skripsi', 'Tiga ransum diberikan ke 24 ekor sapi jantan muda selama 120 hari. Penimbangan tiap 14 hari dan pencatatan sisa pakan harian.', 'Ransum 30% lamtoro + putak menaikkan PBBH dari 0,18 menjadi 0,39 kg/hari.', { specs: [['Ternak', 'Sapi bali jantan, 1,5–2 tahun'], ['Rancangan', 'RAL, 3 perlakuan × 8 ekor']] }),
      ]),
      S.table('Formulasi ransum uji (bahan kering)', ['Bahan', 'Ransum A', 'Ransum B', 'Ransum C'], [
        ['Rumput lapangan', '100%', '70%', '50%'],
        ['Daun lamtoro', '–', '30%', '30%'],
        ['Putak (empulur gewang)', '–', '–', '20%'],
        ['Protein kasar', '6,1%', '10,4%', '9,8%'],
      ]),
      S.exp('Pengalaman', [
        exp('2024', 'Magang', 'Peternakan sapi potong, Kabupaten Kupang', ['Recording bobot badan, vaksinasi SE, dan penanganan sapi baru datang.']),
        exp('2023', 'Pendamping kelompok ternak', 'Program pengabdian kampus', ['Melatih pembuatan silase jagung dengan drum bekas untuk 3 kelompok.']),
      ]),
      S.cred('Sertifikasi', [cred('Inseminator ternak', 'Balai Inseminasi Buatan', 2024), cred('Juru uji ternak', 'Dinas Peternakan Provinsi NTT', 2024)]),
    ],
  }),

  T('kehutanan', K, 'Kehutanan', 'lapangan-hutan', 'Plot Hutan', 'Inventarisasi tegakan, pemetaan, dan perhutanan sosial.', {
    person: person('Rini Oktaviani Sagala, S.Hut.', 'Rimbawan, minat inventarisasi hutan', { univ: 'Universitas Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk surveyor hutan atau NGO konservasi' },
      'Saya paling betah di lapangan dengan pita diameter, kompas, dan GPS. Selama kuliah saya ikut tiga kegiatan inventarisasi tegakan dan dua program perhutanan sosial, dari membuat plot sampai rapat dengan kelompok tani hutan.'),
    highlights: hl(['62', 'plot ukur dibuat'], ['1.840', 'pohon diukur'], ['3', 'ekspedisi lapangan'], ['1', 'peta tutupan lahan desa']),
    sections: [
      S.proj('Kegiatan lapangan', [
        proj('Inventarisasi tegakan hutan kemenyan rakyat', 'Jul 2024', 'Ketua regu ukur', 'Plot lingkaran 0,1 ha dengan intensitas sampling 2%. Mengukur diameter, tinggi, dan jumlah pohon kemenyan yang masih disadap.', 'Potensi 186 pohon sadap/ha; data dipakai kelompok tani untuk rencana kerja tahunan.', { specs: [['Alat', 'Pita phi, haga hypsometer, GPS'], ['Lokasi', 'Kab. Humbang Hasundutan']] }),
        proj('Peta partisipatif wilayah kelola desa', '2023', 'Pemeta', 'Pemetaan batas wilayah kelola bersama tokoh adat dan perangkat desa, lalu digitasi di QGIS.', 'Peta dipakai sebagai lampiran usulan skema perhutanan sosial.'),
      ]),
      S.table('Ringkasan tegakan (per hektar)', ['Kelas diameter', 'Jumlah pohon', 'Luas bidang dasar', 'Volume'], [
        ['10–19 cm', '312', '5,2 m²', '31 m³'],
        ['20–29 cm', '148', '6,6 m²', '48 m³'],
        ['≥30 cm', '64', '6,1 m²', '57 m³'],
      ]),
      S.exp('Organisasi', [exp('2022–2024', 'Anggota divisi ekspedisi', 'Himpunan mahasiswa pecinta alam kehutanan', ['Pendakian dan survei vegetasi di jalur hutan lindung.'])]),
      S.skills('Keahlian', { Lapangan: ['Inventarisasi hutan', 'Identifikasi pohon', 'Navigasi darat'], Data: ['QGIS', 'Avenza Maps', 'Excel'] }),
    ],
  }),

  T('perikanan', K, 'Budidaya Perairan / Perikanan', 'lapangan-laut', 'Kolam & Tambak', 'Manajemen kualitas air, siklus budidaya, dan catatan produksi.', {
    person: person('Ilham Saputra, S.Pi.', 'Teknisi budidaya udang', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk teknisi tambak' },
      'Satu siklus udang vaname mengajarkan saya bahwa tambak dikelola dengan angka: oksigen terlarut jam 4 pagi, pH sore hari, dan sampling bobot tiap minggu. Saya senang berada di pematang dan rapi dalam mencatat.'),
    highlights: hl(['1', 'siklus penuh 105 hari'], ['86%', 'tingkat kelangsungan hidup'], ['1,32', 'FCR akhir siklus'], ['4', 'petak tambak dipantau']),
    sections: [
      S.exp('Pengalaman', [
        exp('Feb–Jun 2024', 'Magang teknisi', 'Tambak udang intensif, Rembang', ['Pengukuran DO, pH, salinitas, dan suhu dua kali sehari di 4 petak.', 'Sampling bobot mingguan dan penyesuaian program pakan.']),
        exp('2023', 'Asisten laboratorium', 'Laboratorium Budidaya Perairan', ['Kultur pakan alami Chaetoceros dan Artemia untuk praktikum.']),
      ]),
      S.table('Catatan satu siklus (petak B2)', ['Hari', 'Bobot rata-rata', 'Pakan kumulatif', 'Catatan'], [
        ['30', '1,8 g', '210 kg', 'Plankton stabil, kecerahan 35 cm'],
        ['60', '8,4 g', '1.180 kg', 'Kincir ditambah 2 unit'],
        ['90', '15,2 g', '2.960 kg', 'Panen parsial 30%'],
        ['105', '18,1 g', '3.640 kg', 'Panen total, SR 86%'],
      ]),
      S.proj('Penelitian', [proj('Probiotik Bacillus pada pendederan nila', '2024', 'Skripsi', 'Uji 3 dosis probiotik di 12 akuarium terhadap pertumbuhan dan kualitas air.', 'Dosis 10 ml/m³ menurunkan amonia 38% dan menaikkan laju pertumbuhan harian.')]),
      S.cred('Sertifikasi', [cred('Cara Budidaya Ikan yang Baik (CBIB)', 'Dinas Kelautan dan Perikanan', 2024)]),
    ],
  }),

  T('ilmu-kelautan', K, 'Ilmu Kelautan', 'lapangan-laut', 'Transek', 'Survei terumbu karang, oseanografi, dan konservasi pesisir.', {
    person: person('Maria Fransiska Lewerissa, S.Kel.', 'Peneliti muda ekosistem pesisir', { univ: 'Universitas Pattimura', year: 'Lulus 2025', loc: 'Ambon', status: 'Terbuka untuk riset atau konservasi laut' },
      'Saya mulai menyelam sejak SMA di Teluk Ambon dan sekarang menyelam untuk mencatat. Pengalaman saya di survei kondisi karang dengan metode transek foto bawah air dan pemantauan padang lamun bersama nelayan.'),
    highlights: hl(['112', 'penyelaman tercatat'], ['18', 'stasiun survei karang'], ['Advanced', 'lisensi selam'], ['2', 'laporan teknis']),
    sections: [
      S.proj('Survei', [
        proj('Kondisi terumbu karang Teluk Ambon bagian dalam', '2024', 'Skripsi & penyelam survei', 'Underwater Photo Transect di 18 stasiun pada kedalaman 3 dan 7 meter, analisis tutupan dengan CPCe.', 'Tutupan karang hidup rata-rata 27% (kategori sedang); stasiun dekat muara paling rendah.', { specs: [['Metode', 'UPT, transek 50 m'], ['Analisis', 'CPCe, 50 titik acak/frame']] }),
        proj('Monitoring lamun berbasis masyarakat', '2023', 'Fasilitator', 'Melatih 12 nelayan dan pemuda desa memakai kuadran 50×50 cm untuk mencatat tutupan lamun tiap 3 bulan.', 'Data 4 periode berhasil dikumpulkan secara mandiri oleh warga.'),
      ]),
      S.table('Tutupan substrat per kedalaman', ['Kategori', '3 m', '7 m'], [
        ['Karang hidup', '31%', '23%'],
        ['Karang mati beralga', '28%', '34%'],
        ['Pasir & patahan', '26%', '30%'],
        ['Biota lain', '15%', '13%'],
      ]),
      S.cred('Sertifikasi', [cred('Advanced Open Water Diver', 'Asosiasi selam internasional', 2023), cred('Reef Check Ecodiver', 'Program pemantauan terumbu', 2024)]),
      S.skills('Keahlian', { Lapangan: ['Selam ilmiah', 'Identifikasi karang', 'CTD & pengukuran arus'], Data: ['CPCe', 'QGIS', 'Ocean Data View'] }),
    ],
  }),

  T('teknologi-pangan', K, 'Teknologi Pangan', 'klinis-hijau', 'Formula', 'Pengembangan produk, uji mutu, dan keamanan pangan.', {
    person: person('Nabila Khairunnisa, S.TP.', 'Product developer pangan', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk R&D atau QC pangan' },
      'Saya suka proses mengubah resep dapur menjadi produk yang bisa diproduksi ulang dengan mutu sama. Pengalaman saya ada di formulasi, uji organoleptik, dan penyusunan dokumen HACCP untuk UMKM.'),
    highlights: hl(['14', 'formula diuji'], ['30', 'panelis organoleptik'], ['6', 'UMKM didampingi PIRT'], ['1', 'rencana HACCP lengkap']),
    sections: [
      S.proj('Pengembangan produk', [
        proj('Mi kering substitusi tepung mocaf dan daun kelor', '2024', 'Skripsi', 'Substitusi terigu 0–40% dengan mocaf, ditambah 3% bubuk kelor. Uji cooking loss, elongasi, kadar protein, dan kesukaan.', 'Substitusi 20% disukai setara kontrol dengan kadar besi naik 2,1 kali.', { specs: [['Uji', 'Proksimat, tekstur, hedonik 7 skala'], ['Panelis', '30 orang semi terlatih']] }),
        proj('Perpanjangan umur simpan sambal botol', '2023', 'Pendamping UMKM', 'Mengatur ulang suhu hot filling dan pH produk untuk UMKM sambal di Sleman.', 'Umur simpan dari 2 minggu menjadi 3 bulan tanpa pengawet tambahan.'),
      ]),
      S.table('Hasil uji mi (per 100 g)', ['Parameter', 'Kontrol', 'Mocaf 20%', 'Mocaf 40%'], [
        ['Protein', '11,2 g', '10,6 g', '9,1 g'],
        ['Cooking loss', '6,1%', '7,4%', '11,8%'],
        ['Kesukaan (1–7)', '5,8', '5,7', '4,6'],
      ]),
      S.exp('Pengalaman', [exp('Jul–Agu 2024', 'Magang QC', 'Pabrik biskuit, Jawa Tengah', ['Uji kadar air dan aw harian, verifikasi titik kendali kritis di oven.'])]),
      S.cred('Pelatihan', [cred('HACCP dasar', 'Lembaga pelatihan keamanan pangan', 2024), cred('Penyuluh Keamanan Pangan', 'Dinas Kesehatan', 2024)]),
    ],
  }),

  T('teknik-pertanian', K, 'Teknik Pertanian & Biosistem', 'blueprint-hijau', 'Alsintan', 'Rancang bangun alat, irigasi, dan pascapanen.', {
    person: person('Fikri Ramadhan, S.T.P.', 'Insinyur pertanian, minat irigasi presisi', { univ: 'Universitas Padjadjaran', year: 'Lulus 2025', loc: 'Sumedang', status: 'Terbuka untuk perusahaan irigasi atau alsintan' },
      'Saya merancang alat yang bisa dirakit bengkel desa. Proyek utama saya adalah irigasi tetes dengan sensor kelembapan tanah murah untuk kebun cabai, lengkap dengan gambar kerja dan biaya per unit.'),
    highlights: hl(['38%', 'hemat air irigasi'], ['Rp1,9 jt', 'biaya per unit kontroler'], ['3', 'prototipe diuji'], ['0,25 ha', 'lahan uji']),
    sections: [
      S.proj('Rancang bangun', [
        proj('Irigasi tetes otomatis berbasis sensor kelembapan kapasitif', '2024', 'Perancang & teknisi', 'Kontroler ESP32 membuka solenoid saat kelembapan turun di bawah 60% kapasitas lapang. Dirancang ulang 3 kali hingga tahan air dan debu.', 'Pemakaian air turun 38% dibanding penyiraman manual, hasil cabai tidak berbeda nyata.', { specs: [['Sensor', 'Kapasitif v1.2, kalibrasi gravimetri'], ['Debit emitter', '2 L/jam'], ['Daya', 'Panel surya 20 Wp']] }),
        proj('Mesin perontok jagung pedal', '2023', 'Tim tugas besar', 'Perontok silinder pasak dengan penggerak pedal, untuk petani yang belum punya akses listrik.', 'Kapasitas 62 kg/jam dengan biji rusak di bawah 3%.'),
      ]),
      S.table('Uji kinerja irigasi tetes', ['Parameter', 'Manual', 'Otomatis'], [
        ['Air per musim', '412 m³', '255 m³'],
        ['Hasil cabai', '4,1 t/ha', '4,3 t/ha'],
        ['Jam kerja penyiraman', '96 jam', '8 jam'],
      ]),
      S.skills('Keahlian', { Rancang: ['AutoCAD', 'SolidWorks', 'Perhitungan kebutuhan air tanaman'], Elektronika: ['ESP32/Arduino', 'Sensor tanah', 'Panel surya kecil'] }),
    ],
  }),

  T('ilmu-tanah', K, 'Ilmu Tanah', 'lapangan-tanah', 'Profil Tanah', 'Survei tanah, analisis laboratorium, dan rekomendasi pemupukan.', {
    person: person('Agus Wibisono, S.P.', 'Analis tanah dan kesuburan', { univ: 'Universitas Sebelas Maret', year: 'Lulus 2025', loc: 'Surakarta', status: 'Terbuka untuk laboratorium tanah atau perkebunan' },
      'Saya membaca tanah dari profilnya: warna, struktur, dan karatan. Skripsi saya memetakan status hara lahan sawah satu kecamatan untuk menyusun rekomendasi pupuk yang lebih tepat dari dosis anjuran umum.'),
    highlights: hl(['74', 'titik sampel tanah'], ['9', 'parameter dianalisis'], ['1', 'peta status hara'], ['22%', 'potensi hemat urea']),
    sections: [
      S.proj('Survei & pemetaan', [
        proj('Status hara N, P, K sawah Kecamatan Gondangrejo', '2024', 'Skripsi', 'Sampel komposit 0–20 cm di 74 titik dengan grid 500 m. Analisis pH, C-organik, N total, P Bray, K dapat ditukar, lalu interpolasi kriging.', 'Separuh lahan berstatus P tinggi; rekomendasi pupuk P dapat dikurangi.', { specs: [['Metode', 'Grid sampling, kriging'], ['Lab', 'Kjeldahl, Bray I, AAS']] }),
      ]),
      S.table('Deskripsi profil (pedon GR-03)', ['Horizon', 'Kedalaman', 'Warna', 'Tekstur', 'Catatan'], [
        ['Ap', '0–18 cm', '10YR 4/2', 'Lempung berdebu', 'Lapisan olah'],
        ['Bg1', '18–45 cm', '10YR 5/1', 'Lempung', 'Karatan Fe jelas'],
        ['Bg2', '45–90 cm', '2,5Y 5/1', 'Liat', 'Glei'],
      ]),
      S.exp('Pengalaman', [exp('2023–2024', 'Asisten laboratorium', 'Laboratorium Kimia dan Kesuburan Tanah', ['Analisis rutin 300+ sampel, menjaga kalibrasi pH meter dan spektrofotometer.'])]),
      S.skills('Keahlian', { Lapangan: ['Deskripsi profil (Munsell)', 'Survei tanah', 'Bor tanah'], Lab: ['Analisis kimia tanah', 'Spektrofotometri'], Data: ['ArcGIS', 'R'] }),
    ],
  }),

  T('proteksi-tanaman', K, 'Proteksi Tanaman', 'lapangan-padi', 'Pengamatan OPT', 'Pengendalian hama terpadu, diagnosis penyakit, dan sekolah lapang.', {
    person: person('Wayan Sukadana, S.P.', 'Pengamat hama dan penyakit tanaman', { univ: 'Universitas Udayana', year: 'Lulus 2025', loc: 'Tabanan', status: 'Terbuka untuk POPT atau perusahaan agrokimia' },
      'Saya belajar membedakan gejala blas dan kresek dengan berjalan di pematang bersama petani subak. Fokus saya pengendalian hama terpadu: mengamati dulu, menghitung ambang, baru memutuskan.'),
    highlights: hl(['16', 'minggu pengamatan rutin'], ['42%', 'penurunan aplikasi pestisida'], ['25', 'petani peserta SL-PHT'], ['8', 'jenis OPT diidentifikasi']),
    sections: [
      S.proj('Kegiatan', [
        proj('Sekolah lapang PHT padi di subak', 'MT 2024', 'Fasilitator pendamping', 'Pengamatan mingguan agroekosistem, perhitungan populasi wereng dan musuh alami, serta diskusi keputusan bersama petani.', 'Frekuensi semprot turun dari 7 menjadi 4 kali tanpa kehilangan hasil.'),
        proj('Uji Trichoderma terhadap layu fusarium tomat', '2024', 'Skripsi', 'Isolat lokal diuji di rumah kaca dengan 4 dosis aplikasi pada media semai.', 'Kejadian penyakit turun dari 46% menjadi 12%.', { specs: [['Rancangan', 'RAL, 5 perlakuan'], ['Pengamatan', 'Masa inkubasi, kejadian penyakit']] }),
      ]),
      S.table('Pengamatan mingguan (rata-rata per rumpun)', ['Minggu', 'Wereng batang coklat', 'Laba-laba', 'Keputusan'], [
        ['4', '0,8', '1,2', 'Amati'],
        ['6', '3,1', '1,4', 'Amati'],
        ['8', '9,6', '1,0', 'Aplikasi selektif'],
        ['10', '2,2', '1,6', 'Amati'],
      ]),
      S.skills('Keahlian', { Lapangan: ['Diagnosis gejala', 'Perhitungan ambang ekonomi', 'Fasilitasi petani'], Lab: ['Isolasi jamur', 'Identifikasi serangga'] }),
    ],
  }),

  T('biologi', K, 'Biologi', 'akademik-hijau', 'Herbarium', 'Penelitian, kerja laboratorium dan lapangan, serta publikasi.', {
    person: person('Laras Ayuningtyas, S.Si.', 'Biolog, minat ekologi dan biologi molekuler', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Melanjutkan studi atau asisten peneliti' },
      'Skripsi saya menggabungkan dua hal yang jarang bertemu: survei capung di lapangan dan barcoding DNA di laboratorium. Saya terbiasa dengan pekerjaan yang butuh kesabaran, dari menunggu PCR sampai menunggu capung hinggap.'),
    highlights: hl(['37', 'spesies capung tercatat'], ['64', 'sekuens COI dihasilkan'], ['3,78', 'IPK'], ['1', 'artikel jurnal nasional']),
    sections: [
      S.text('Minat penelitian', ['Bioindikator kualitas perairan tawar, terutama Odonata, dan pemanfaatan DNA barcoding untuk identifikasi nimfa yang sulit dibedakan secara morfologi.']),
      S.pub('Publikasi', [
        pub('Ayuningtyas L, Rahman F. Keanekaragaman Odonata di sepanjang gradien urban Sungai Ciliwung.', 'Jurnal Biologi Indonesia', 2025),
        pub('Ayuningtyas L. Barcoding DNA nimfa capung dari tiga anak sungai di Depok.', 'Poster, Seminar Nasional Biologi', 2024),
      ]),
      S.exp('Pengalaman riset', [
        exp('2024–2025', 'Asisten peneliti', 'Laboratorium Genetika', ['Ekstraksi DNA, PCR, dan pembacaan elektroforesis untuk proyek barcoding serangga air.']),
        exp('2023', 'Anggota ekspedisi', 'Kelompok studi biologi', ['Survei herpetofauna dan capung di taman nasional selama 10 hari.']),
      ]),
      S.skills('Keahlian', { Laboratorium: ['Ekstraksi DNA', 'PCR', 'Mikroskopi'], Lapangan: ['Survei transek', 'Koleksi spesimen'], Data: ['MEGA', 'R (vegan)', 'BOLD Systems'] }),
    ],
  }),

  T('ilmu-lingkungan', K, 'Ilmu / Teknik Lingkungan Hayati', 'metrik-zamrud', 'Jejak Air', 'Pemantauan lingkungan, kajian dampak, dan program sampah.', {
    person: person('Rizky Amelia Putri, S.Si.', 'Analis lingkungan', { univ: 'Universitas Andalas', year: 'Lulus 2025', loc: 'Padang', status: 'Terbuka untuk konsultan lingkungan atau CSR' },
      'Saya terbiasa mengubah data pemantauan menjadi keputusan: titik mana yang perlu diperiksa ulang, program mana yang benar-benar mengurangi sampah. Pengalaman saya di uji kualitas air sungai dan bank sampah tingkat kelurahan.'),
    highlights: hl(['12', 'titik pantau sungai'], ['6', 'bulan data kualitas air'], ['1,8 ton', 'sampah terpilah per bulan'], ['3', 'bank sampah aktif']),
    sections: [
      S.proj('Proyek', [
        proj('Indeks pencemaran Batang Kuranji', '2024', 'Skripsi', 'Sampling bulanan BOD, COD, TSS, DO, dan fecal coliform di 12 titik dari hulu ke hilir.', 'Status berubah dari cemar ringan ke cemar sedang setelah kawasan permukiman padat.', { specs: [['Baku mutu', 'PP 22/2021 kelas II'], ['Metode', 'Indeks Pencemaran']] }),
        proj('Bank sampah kelurahan', '2023–2024', 'Pendamping', 'Menyusun buku tabungan, jadwal timbang, dan kerja sama dengan pengepul.', 'Tiga unit aktif dengan 1,8 ton sampah terpilah per bulan.'),
      ]),
      S.table('Ringkasan kualitas air (rata-rata 6 bulan)', ['Segmen', 'DO (mg/L)', 'BOD (mg/L)', 'Status'], [
        ['Hulu', '6,8', '2,1', 'Memenuhi'],
        ['Tengah', '5,2', '4,6', 'Cemar ringan'],
        ['Hilir', '3,9', '7,8', 'Cemar sedang'],
      ]),
      S.cred('Pelatihan', [cred('Penyusun dokumen UKL-UPL', 'Lembaga pelatihan lingkungan', 2024), cred('Pengambilan contoh uji air', 'Laboratorium lingkungan terakreditasi', 2024)]),
    ],
  }),

  T('arsitektur-lanskap', K, 'Arsitektur Lanskap', 'studio-hijau', 'Ruang Terbuka', 'Desain taman dan ruang publik dengan gambar, rencana tanam, dan proses.', {
    person: person('Kirana Larasati, S.P.', 'Desainer lanskap', { univ: 'Institut Pertanian Bogor', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk studio lanskap' },
      'Saya merancang ruang luar yang tetap hidup lima tahun setelah diresmikan. Karena itu saya memilih tanaman lokal yang tahan dirawat seadanya, dan selalu bertanya kepada calon pengguna sebelum menggambar.'),
    sections: [
      S.works('Karya pilihan', [
        { title: 'Taman tepi Sungai Cisadane', year: 2024, medium: 'Rencana tapak, potongan, rencana tanam', place: 'Studio akhir', note: 'Taman tepi sungai yang boleh tergenang: tanaman tahan banjir, jalur setapak di atas elevasi banjir tahunan.' },
        { title: 'Halaman sekolah dasar', year: 2023, medium: 'Desain partisipatif, maket', place: 'Pengabdian masyarakat', note: 'Dirancang bersama 40 murid kelas 4–5 lewat lokakarya menggambar.' },
        { title: 'Koridor hijau kampus', year: 2023, medium: 'Inventarisasi pohon, rencana pemeliharaan', place: 'Mata kuliah studio', note: 'Mempertahankan 86% pohon eksisting.' },
        { title: 'Taman atap kantor', year: 2022, medium: 'Detail media tanam ringan', place: 'Kerja praktik', note: 'Beban media di bawah 150 kg/m².' },
      ]),
      S.table('Rencana tanam (ringkas)', ['Jenis', 'Nama lokal', 'Fungsi'], [
        ['Ficus benjamina', 'Beringin', 'Peneduh utama'],
        ['Lagerstroemia speciosa', 'Bungur', 'Aksen bunga ungu'],
        ['Phragmites karka', 'Gelagah', 'Tepi air, penahan erosi'],
        ['Ophiopogon japonicus', 'Rumput kucai', 'Penutup tanah'],
      ]),
      S.skills('Alat', { Gambar: ['AutoCAD', 'SketchUp', 'Lumion', 'Gambar tangan'], Tanaman: ['Pemilihan tanaman lokal', 'Rencana pemeliharaan'] }),
    ],
  }),
];
