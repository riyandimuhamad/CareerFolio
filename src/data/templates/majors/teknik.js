import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'teknik';

export default [
  T('teknik-sipil', K, 'Teknik Sipil', 'blueprint-navy', 'Lembar Kerja', 'Proyek struktur dan konstruksi disajikan seperti gambar kerja.', {
    person: person('Bagus Setiawan, S.T.', 'Insinyur sipil, minat struktur gedung', { univ: 'Institut Teknologi Sepuluh Nopember', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk site engineer atau structural engineer' },
      'Kerja praktik di proyek gedung 12 lantai membuat saya paham jarak antara gambar dan lapangan. Sekarang saya menghitung struktur dengan selalu bertanya: bisakah ini dicor dan dipasang dengan alat yang ada di proyek?'),
    highlights: hl(['12 lt', 'gedung proyek kerja praktik'], ['4', 'tugas besar struktur'], ['SKK', 'Ahli Muda Teknik Bangunan Gedung'], ['3,58', 'IPK']),
    sections: [
      S.proj('Proyek', [
        proj('Perencanaan struktur gedung kuliah 8 lantai tahan gempa', '2024', 'Tugas akhir', 'Sistem rangka pemikul momen khusus beton bertulang di tanah lunak. Analisis respons spektrum, desain balok-kolom-dinding geser, dan fondasi tiang pancang.', 'Simpangan antar tingkat maksimum 1,6% (batas 2%); volume beton 6% lebih hemat dari desain awal.', { specs: [['Acuan', 'SNI 1726:2019, SNI 2847:2019'], ['Perangkat', 'ETABS, SAFE, spColumn'], ['Kelas situs', 'SE (tanah lunak)']] }),
        proj('Rencana anggaran biaya jembatan beton 30 m', '2023', 'Tugas besar', 'Volume pekerjaan, analisa harga satuan, dan kurva-S untuk jembatan desa bentang tunggal.', 'Selisih estimasi 4,2% dari HPS pembanding.'),
      ]),
      S.exp('Kerja praktik', [
        exp('Jul–Sep 2024', 'Kerja praktik pengawasan', 'Proyek gedung kantor 12 lantai, Surabaya', ['Mengecek pembesian kolom dan balok terhadap shop drawing sebelum pengecoran.', 'Membuat laporan harian volume cor dan hasil uji slump.']),
      ]),
      S.table('Daftar gambar tugas akhir', ['No.', 'Judul gambar', 'Skala'], [
        ['S-01', 'Denah pembalokan lantai tipikal', '1:200'],
        ['S-05', 'Detail penulangan kolom K1', '1:20'],
        ['S-09', 'Denah fondasi dan pile cap', '1:200'],
        ['S-12', 'Detail dinding geser', '1:25'],
      ]),
      S.cred('Sertifikasi', [cred('SKK Ahli Muda Teknik Bangunan Gedung', 'LPJK', 2025), cred('Autodesk Revit Structure', 'Pelatihan resmi', 2024)]),
    ],
  }),

  T('teknik-mesin', K, 'Teknik Mesin', 'blueprint-arang', 'Spesifikasi', 'Desain, manufaktur, dan analisis dengan angka yang jelas.', {
    person: person('Rizal Fadhillah, S.T.', 'Insinyur mesin, minat desain dan manufaktur', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk design engineer atau maintenance engineer' },
      'Saya merancang komponen sampai bisa dibuat di bengkel, bukan hanya cantik di layar CAD. Tim mobil hemat energi mengajari saya pentingnya toleransi, jadwal manufaktur, dan bobot setiap gram.'),
    highlights: hl(['312 km/L', 'efisiensi mobil tim kampus'], ['−1,4 kg', 'bobot sasis setelah redesign'], ['CSWA', 'sertifikasi SolidWorks'], ['2', 'proyek industri']),
    sections: [
      S.proj('Proyek', [
        proj('Redesign sasis mobil hemat energi', '2024', 'Kepala divisi sasis', 'Sasis tubular aluminium 6061 dioptimasi dengan analisis FEA pada beban belok dan pengereman. Las TIG dikerjakan bersama bengkel kampus.', 'Bobot turun 1,4 kg dengan faktor keamanan tetap di atas 2.', { specs: [['Material', 'Al 6061-T6'], ['Analisis', 'ANSYS Static Structural'], ['Lomba', 'Kompetisi mobil hemat energi nasional']] }),
        proj('Analisis getaran pompa sentrifugal', '2024', 'Tugas akhir', 'Pengukuran spektrum getaran untuk mendeteksi misalignment pada pompa air pendingin.', 'Rekomendasi alignment menurunkan amplitudo 1× RPM sebesar 63%.'),
      ]),
      S.exp('Pengalaman', [
        exp('Jun–Agu 2024', 'Magang maintenance', 'Pabrik komponen otomotif, Bekasi', ['Menyusun jadwal preventive maintenance 14 mesin press.', 'Analisis akar masalah kebocoran hidrolik dengan diagram fishbone.']),
      ]),
      S.skills('Keahlian', { Desain: ['SolidWorks', 'AutoCAD', 'GD&T'], Analisis: ['ANSYS', 'MATLAB'], Bengkel: ['Bubut & frais', 'Las TIG dasar'] }),
      S.cred('Sertifikasi', [cred('CSWA', 'Dassault Systèmes', 2024)]),
    ],
  }),

  T('teknik-elektro', K, 'Teknik Elektro', 'terminal-terang', 'Rangkaian', 'Sistem tenaga, elektronika, dan kendali dengan dokumentasi teknis.', {
    person: person('Muhammad Faris Alfarizi, S.T.', 'Insinyur elektro, minat sistem tenaga', { univ: 'Universitas Hasanuddin', year: 'Lulus 2025', loc: 'Makassar', status: 'Terbuka untuk electrical engineer' },
      'Saya bekerja di antara panel distribusi dan baris kode mikrokontroler. Tugas akhir saya memantau kualitas daya gedung kampus secara langsung, dan hasilnya dipakai bagian sarana untuk mengatur ulang beban.'),
    highlights: hl(['0,78 → 0,95', 'faktor daya setelah kompensasi'], ['14', 'panel dipantau'], ['K3 Listrik', 'sertifikat'], ['2', 'publikasi seminar']),
    sections: [
      S.proj('Proyek', [
        proj('Pemantau kualitas daya gedung berbasis IoT', '2024', 'Tugas akhir', 'Modul PZEM-004T di 14 panel, data dikirim ke server lewat MQTT dan ditampilkan di dasbor. Analisis harmonisa dan faktor daya per jam.', 'Rekomendasi kapasitor bank menaikkan faktor daya 0,78 menjadi 0,95.', { tags: ['ESP32', 'MQTT', 'Grafana'], specs: [['Sampling', '1 data/10 detik'], ['Uptime', '98,6% selama 2 bulan']] }),
        proj('Inverter satu fasa 500 W', '2023', 'Tugas besar', 'Inverter gelombang sinus murni berbasis SPWM untuk sistem panel surya rumahan.', 'THD tegangan 3,8% pada beban penuh.', { tags: ['SPWM', 'MOSFET', 'Proteus'] }),
      ]),
      S.exp('Kerja praktik', [exp('Jul–Agu 2024', 'Kerja praktik', 'Gardu induk 150 kV', ['Inspeksi rutin trafo daya dan pencatatan beban harian.', 'Mempelajari skema proteksi relai jarak.'])]),
      S.pub('Publikasi', [pub('Alfarizi MF, dkk. Pemantauan harmonisa beban gedung pendidikan dengan sensor biaya rendah.', 'Seminar Nasional Teknik Elektro', 2024)]),
      S.skills('Keahlian', { Tenaga: ['ETAP', 'Analisis aliran daya', 'Proteksi'], Elektronika: ['Desain PCB (KiCad)', 'Mikrokontroler'], Pemrograman: ['C/C++', 'Python'] }),
    ],
  }),

  T('teknik-industri', K, 'Teknik Industri', 'metrik-navy', 'Lini Produksi', 'Perbaikan proses, efisiensi, dan hasil terukur.', {
    person: person('Annisa Rahmadhani, S.T.', 'Industrial engineer, minat lean & supply chain', { univ: 'Universitas Andalas', year: 'Lulus 2025', loc: 'Padang', status: 'Terbuka untuk management trainee' },
      'Saya suka mengamati lantai produksi dengan stopwatch dan pertanyaan "mengapa" yang diulang lima kali. Proyek saya selalu berakhir dengan angka sebelum-sesudah yang bisa dicek ulang.'),
    highlights: hl(['−23%', 'waktu siklus lini pengemasan'], ['Rp146 jt', 'penghematan tahunan (estimasi)'], ['Green Belt', 'Lean Six Sigma'], ['3', 'proyek perbaikan']),
    sections: [
      S.proj('Proyek perbaikan', [
        proj('Line balancing lini pengemasan kopi bubuk', '2024', 'Tugas akhir', 'Time study 9 stasiun, penyusunan precedence diagram, dan penyeimbangan ulang dengan metode RPW.', 'Efisiensi lintasan naik dari 64% ke 86%; waktu siklus turun 23%.', { specs: [['Metode', 'Time study, RPW'], ['Validasi', 'Simulasi Arena 30 replikasi']] }),
        proj('Pengurangan cacat jahitan karung', '2023', 'Magang', 'DMAIC pada lini karung plastik: diagram pareto, fishbone, dan uji perubahan setelan mesin.', 'Cacat turun dari 4,1% menjadi 1,7%.'),
      ]),
      S.table('Sebelum dan sesudah', ['Indikator', 'Sebelum', 'Sesudah'], [
        ['Waktu siklus', '52 detik', '40 detik'],
        ['Efisiensi lintasan', '64%', '86%'],
        ['Output per shift', '1.380 pak', '1.790 pak'],
        ['Operator', '11', '10'],
      ]),
      S.cred('Sertifikasi', [cred('Lean Six Sigma Green Belt', 'Lembaga sertifikasi profesi', 2024), cred('Microsoft Excel Expert', 'Microsoft', 2023)]),
      S.skills('Alat', { Analisis: ['Minitab', 'Arena', 'Excel Solver'], Metode: ['Lean', 'DMAIC', 'Ergonomi'] }),
    ],
  }),

  T('teknik-kimia', K, 'Teknik Kimia', 'klinis-biru', 'Neraca Massa', 'Desain proses, operasi pabrik, dan riset terukur.', {
    person: person('Grace Natalia Siregar, S.T.', 'Process engineer muda', { univ: 'Universitas Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk process engineer' },
      'Saya menghabiskan tiga bulan di unit utilitas pabrik kelapa sawit dan menyadari bahwa efisiensi besar sering bersembunyi di uap dan air. Prarancangan pabrik saya mengolah limbah cair sawit menjadi biogas.'),
    highlights: hl(['30.000 t', 'kapasitas prarancangan'], ['IRR 21%', 'kelayakan ekonomi'], ['Aspen HYSYS', 'simulasi proses'], ['1', 'paten sederhana (pendamping)']),
    sections: [
      S.proj('Proyek', [
        proj('Prarancangan pabrik biogas dari POME', '2024', 'Tugas akhir', 'Neraca massa dan energi, pemilihan reaktor covered lagoon vs CSTR, desain alat utama, dan analisis ekonomi.', 'Listrik 1,2 MW cukup untuk pabrik dan 800 rumah; IRR 21%, BEP 41%.', { specs: [['Simulasi', 'Aspen HYSYS'], ['Reaktor', 'CSTR mesofilik, 35 °C'], ['Ekonomi', 'NPV 20 tahun']] }),
        proj('Adsorpsi logam berat dengan karbon aktif cangkang sawit', '2023', 'Penelitian', 'Variasi suhu aktivasi dan waktu kontak untuk penyerapan Pb²⁺.', 'Kapasitas adsorpsi 38 mg/g, mengikuti isoterm Langmuir.'),
      ]),
      S.exp('Kerja praktik', [exp('Jun–Agu 2024', 'Kerja praktik', 'Pabrik kelapa sawit, Sumatera Utara', ['Evaluasi efisiensi boiler: rasio steam-to-fuel 2,1 dengan rekomendasi perbaikan air umpan.'])]),
      S.cred('Sertifikasi', [cred('Operator boiler kelas II', 'Kemnaker RI', 2024), cred('HAZOP dasar', 'Pelatihan industri', 2024)]),
    ],
  }),

  T('arsitektur', K, 'Arsitektur', 'studio-terakota', 'Studio', 'Karya desain arsitektur sebagai galeri proyek dengan narasi.', {
    person: person('Rahadian Putra Nugraha, S.Ars.', 'Desainer arsitektur', { univ: 'Universitas Parahyangan', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk biro arsitek' },
      'Saya merancang dengan mulai dari iklim: arah matahari, angin, dan hujan. Proyek-proyek saya mencoba membuat bangunan yang sejuk tanpa banyak bergantung pada pendingin ruangan.'),
    sections: [
      S.works('Proyek pilihan', [
        { title: 'Rusunawa Tamansari', year: 2025, medium: 'Studio tugas akhir', place: 'Bandung', note: 'Hunian vertikal 5 lantai dengan koridor ventilasi silang dan ruang bersama tiap dua lantai.', role: 'Perancang' },
        { title: 'Pasar Kosambi', year: 2024, medium: 'Revitalisasi, studio 7', place: 'Bandung', note: 'Atap ganda memisahkan panas dari ruang dagang; pedagang lama tetap di lantai dasar.', role: 'Perancang' },
        { title: 'Rumah tumbuh 36 m²', year: 2023, medium: 'Sayembara mahasiswa', place: 'Finalis', note: 'Struktur bisa ditambah satu lantai tanpa membongkar.', role: 'Tim 3 orang' },
        { title: 'Paviliun bambu', year: 2023, medium: 'Workshop bangun', place: 'Kampus', note: 'Dibangun dengan sambungan baut dan pasak dalam 6 hari.', role: 'Pelaksana' },
      ]),
      S.text('Pendekatan', ['Setiap proyek saya dokumentasikan dari sketsa tangan, simulasi bayangan, sampai gambar kerja. Saya lebih percaya pada rancangan yang diuji di maket daripada yang hanya bagus di render.']),
      S.skills('Alat', { Desain: ['Rhino', 'SketchUp', 'Revit', 'AutoCAD'], Analisis: ['Ladybug', 'Climate Consultant'], Presentasi: ['Enscape', 'Gambar tangan', 'Maket'] }),
    ],
  }),

  T('pwk', K, 'Perencanaan Wilayah & Kota', 'swiss-biru', 'Rencana', 'Analisis spasial, rencana tata ruang, dan partisipasi warga.', {
    person: person('Nurul Hikmah, S.T.', 'Perencana kota muda', { univ: 'Universitas Hasanuddin', year: 'Lulus 2025', loc: 'Makassar', status: 'Terbuka untuk konsultan perencanaan' },
      'Saya percaya peta yang baik lahir dari obrolan di pos ronda sama banyaknya dengan dari citra satelit. Pengalaman saya mencakup analisis spasial, penyusunan RDTR, dan lokakarya warga.'),
    highlights: hl(['3', 'dokumen rencana dibantu'], ['420', 'responden survei rumah tangga'], ['8', 'lokakarya warga'], ['QGIS', 'alat utama']),
    sections: [
      S.proj('Proyek', [
        proj('Kesesuaian lahan permukiman di pinggiran Makassar', '2024', 'Tugas akhir', 'Overlay kemiringan, rawan banjir, jaringan jalan, dan pola ruang RTRW untuk menilai arah perkembangan kota.', 'Peta zona prioritas dan rekomendasi pengendalian alih fungsi sawah.', { specs: [['Metode', 'Weighted overlay, AHP'], ['Data', 'DEMNAS, citra Sentinel-2']] }),
        proj('Studio perencanaan kawasan pesisir', '2023', 'Tim perencana', 'Survei 420 rumah tangga nelayan, pemetaan partisipatif, dan konsep penataan kampung.', 'Konsep dipresentasikan ke kelurahan dan diadopsi sebagai bahan musrenbang.'),
      ]),
      S.exp('Magang', [exp('Jan–Mar 2024', 'Magang perencana', 'Konsultan perencanaan, Makassar', ['Membantu penyusunan peta dan matriks ITBX untuk RDTR kecamatan.'])]),
      S.skills('Keahlian', { Spasial: ['QGIS', 'ArcGIS', 'Analisis jaringan'], Sosial: ['Survei rumah tangga', 'FGD', 'Pemetaan partisipatif'] }),
    ],
  }),

  T('teknik-geodesi', K, 'Teknik Geodesi / Geomatika', 'blueprint-hijau', 'Koordinat', 'Survei, pemetaan, dan pengolahan data geospasial.', {
    person: person('Hendra Kurniawan, S.T.', 'Surveyor dan analis geospasial', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk surveyor atau GIS analyst' },
      'Saya nyaman membawa total station ke lapangan pagi hari lalu memproses data foto udara di malam hari. Akurasi bagi saya bukan angka di laporan, tapi patok yang bisa ditemukan kembali.'),
    highlights: hl(['4,2 cm', 'RMSE ortofoto'], ['86 ha', 'area pemetaan drone'], ['32', 'titik kontrol GNSS'], ['SKK', 'Juru ukur']),
    sections: [
      S.proj('Proyek', [
        proj('Pemetaan bidang tanah desa dengan foto udara', '2024', 'Tugas akhir', 'Akuisisi drone 86 ha, 32 GCP diukur dengan GNSS RTK, pengolahan fotogrametri dan digitasi bidang.', 'Ortofoto GSD 5 cm dengan RMSE horizontal 4,2 cm.', { specs: [['Alat', 'GNSS RTK, drone quadcopter'], ['Perangkat lunak', 'Agisoft Metashape, QGIS']] }),
        proj('Pengukuran topografi rencana embung', '2023', 'Juru ukur', 'Poligon tertutup dan detail situasi dengan total station untuk desain embung desa.', 'Salah penutup sudut 12" dan linier 1:12.000.'),
      ]),
      S.table('Ketelitian hasil', ['Uji', 'Hasil', 'Syarat'], [
        ['RMSE horizontal', '4,2 cm', '≤ 10 cm'],
        ['RMSE vertikal', '7,8 cm', '≤ 15 cm'],
        ['CE90', '6,4 cm', '≤ 15 cm'],
      ]),
      S.cred('Sertifikasi', [cred('SKK Juru Ukur Kadastral', 'LPJK', 2025), cred('Pilot drone (izin operasi)', 'Pelatihan resmi', 2024)]),
    ],
  }),

  T('teknik-geologi', K, 'Teknik Geologi', 'lapangan-batu', 'Singkapan', 'Pemetaan lapangan, petrografi, dan laporan geologi.', {
    person: person('Arif Wicaksono, S.T.', 'Geolog lapangan', { univ: 'Universitas Pembangunan Nasional "Veteran" Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk geologist eksplorasi' },
      'Saya menghabiskan 40 hari pemetaan geologi mandiri di perbukitan Kulon Progo dengan palu, kompas, dan loupe. Senang mendeskripsikan batuan secara rinci dan menyusun cerita geologi dari singkapan yang tersebar.'),
    highlights: hl(['40', 'hari pemetaan mandiri'], ['9 km²', 'luas daerah pemetaan'], ['186', 'stasiun pengamatan'], ['24', 'sayatan tipis dianalisis']),
    sections: [
      S.proj('Pemetaan & penelitian', [
        proj('Geologi dan alterasi hidrotermal daerah Kokap', '2024', 'Pemetaan mandiri', 'Pemetaan skala 1:12.500, pengukuran stratigrafi terukur, dan analisis petrografi andesit teralterasi.', 'Tiga zona alterasi (propilitik, argilik, filik) dipetakan dengan rekomendasi titik sampling lanjutan.', { specs: [['Skala peta', '1:12.500'], ['Analisis', 'Petrografi, XRD']] }),
      ]),
      S.table('Satuan batuan (dari tua ke muda)', ['Satuan', 'Litologi utama', 'Umur', 'Tebal'], [
        ['Breksi andesit', 'Breksi, lava andesit', 'Oligosen', '>350 m'],
        ['Intrusi andesit', 'Andesit porfiri', 'Miosen Awal', '—'],
        ['Batugamping', 'Kalkarenit', 'Miosen Tengah', '120 m'],
        ['Endapan aluvial', 'Pasir, kerikil', 'Holosen', '<10 m'],
      ]),
      S.exp('Pengalaman', [exp('Jul–Agu 2024', 'Kerja praktik', 'Perusahaan eksplorasi mineral, Sulawesi', ['Logging inti bor 640 m dan input data ke database pengeboran.'])]),
      S.skills('Keahlian', { Lapangan: ['Pemetaan geologi', 'Core logging', 'Stratigrafi terukur'], Lab: ['Petrografi', 'XRD dasar'], Data: ['ArcGIS', 'Leapfrog'] }),
    ],
  }),

  T('teknik-pertambangan', K, 'Teknik Pertambangan', 'metrik-emas', 'Produksi Tambang', 'Perencanaan tambang, produksi, dan keselamatan kerja.', {
    person: person('Daniel Simanjuntak, S.T.', 'Mine planning engineer muda', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Balikpapan', status: 'Terbuka untuk tambang site Kalimantan/Sulawesi' },
      'Saya bekerja dengan angka produksi yang dipantau per jam: produktivitas alat, stripping ratio, dan jarak angkut. Tugas akhir saya mengoptimasi pasangan alat gali-muat dan angkut di tambang batubara terbuka.'),
    highlights: hl(['+14%', 'produktivitas fleet setelah rematching'], ['5,8', 'stripping ratio desain'], ['POP', 'Pengawas Operasional Pertama'], ['3', 'bulan di site']),
    sections: [
      S.proj('Proyek', [
        proj('Optimasi keserasian alat gali-muat dan angkut', '2024', 'Tugas akhir', 'Cycle time ekskavator dan dump truck diukur di 3 front kerja, lalu dihitung match factor dan antrean.', 'Mengurangi 2 unit truk per fleet dengan produksi naik 14%.', { specs: [['Metode', 'Match factor, teori antrean'], ['Alat', 'Ekskavator 200 t, truk 100 t']] }),
        proj('Rancangan pit tahunan', '2024', 'Magang', 'Desain pit dan jalan angkut berdasarkan model geologi dan batas IUP.', 'Rencana produksi 1,2 juta ton dengan SR 5,8.'),
      ]),
      S.table('Data produksi mingguan (contoh)', ['Minggu', 'Overburden (bcm)', 'Batubara (ton)', 'SR'], [
        ['1', '142.000', '24.100', '5,9'],
        ['2', '151.500', '26.800', '5,7'],
        ['3', '148.200', '25.300', '5,9'],
      ]),
      S.cred('Sertifikasi', [cred('Pengawas Operasional Pertama (POP)', 'Kementerian ESDM', 2025), cred('Surpac', 'Pelatihan perangkat lunak', 2024)]),
    ],
  }),

  T('teknik-perminyakan', K, 'Teknik Perminyakan', 'metrik-baja', 'Reservoir', 'Analisis reservoir, produksi, dan pemboran dengan data teknis.', {
    person: person('Fadli Akbar, S.T.', 'Petroleum engineer muda', { univ: 'Universitas Trisakti', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk production atau reservoir engineer' },
      'Saya menikmati pekerjaan yang menghubungkan data sumur dengan keputusan lapangan. Tugas akhir saya mengevaluasi kandidat sumur untuk artificial lift berdasarkan data produksi dan uji sumur.'),
    highlights: hl(['18', 'sumur dievaluasi'], ['+320 bopd', 'potensi tambahan produksi'], ['IWCF', 'Level 2'], ['PETREL', 'pemodelan']),
    sections: [
      S.proj('Proyek', [
        proj('Seleksi kandidat ESP pada lapangan minyak tua', '2024', 'Tugas akhir', 'Analisis IPR, nodal analysis, dan screening kriteria untuk 18 sumur sucker rod pump.', '5 sumur direkomendasikan beralih ke ESP dengan tambahan 320 bopd.', { specs: [['Perangkat', 'PIPESIM, Excel'], ['Data', 'Uji produksi & pressure build-up']] }),
      ]),
      S.table('Ringkasan kandidat', ['Sumur', 'Qo saat ini', 'Qo potensial', 'Rekomendasi'], [
        ['X-04', '112 bopd', '186 bopd', 'ESP'],
        ['X-11', '96 bopd', '171 bopd', 'ESP'],
        ['X-15', '54 bopd', '61 bopd', 'Pertahankan SRP'],
      ]),
      S.exp('Kerja praktik', [exp('Jul–Agu 2024', 'Kerja praktik production', 'Lapangan minyak darat, Jawa Barat', ['Monitoring produksi harian dan analisis decline curve.'])]),
      S.cred('Sertifikasi', [cred('IWCF Well Control Level 2', 'IWCF', 2024), cred('Basic Sea Survival', 'Lembaga pelatihan migas', 2024)]),
    ],
  }),

  T('teknik-lingkungan', K, 'Teknik Lingkungan', 'blueprint-tembaga', 'Unit Proses', 'Desain pengolahan air, limbah, dan persampahan.', {
    person: person('Aulia Rahma, S.T.', 'Insinyur lingkungan, minat pengolahan air', { univ: 'Institut Teknologi Sepuluh Nopember', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk process engineer IPAL/WTP' },
      'Saya merancang instalasi pengolahan yang bisa dioperasikan oleh operator dengan pelatihan singkat. Tugas akhir saya mendesain IPAL komunal untuk 300 rumah dengan lahan terbatas.'),
    highlights: hl(['300', 'rumah terlayani desain IPAL'], ['86%', 'efisiensi penyisihan BOD'], ['3', 'unit proses dirancang'], ['SKK', 'Ahli Muda Teknik Lingkungan']),
    sections: [
      S.proj('Desain', [
        proj('IPAL komunal dengan ABR dan wetland', '2024', 'Tugas akhir', 'Perhitungan debit, desain anaerobic baffled reactor 6 kompartemen dan constructed wetland aliran bawah permukaan.', 'BOD efluen 28 mg/L, memenuhi baku mutu domestik; biaya Rp1,6 juta per sambungan rumah.', { specs: [['Debit desain', '180 m³/hari'], ['Lahan', '420 m²'], ['Acuan', 'Permen LHK 68/2016']] }),
        proj('Evaluasi TPS3R kelurahan', '2023', 'Tim studi', 'Timbulan dan komposisi sampah 8 hari, kapasitas pemilahan, dan neraca massa.', 'Reduksi sampah ke TPA 34%; rekomendasi tambahan komposter.'),
      ]),
      S.table('Kinerja unit (perhitungan desain)', ['Parameter', 'Influen', 'Setelah ABR', 'Efluen akhir'], [
        ['BOD', '200 mg/L', '64 mg/L', '28 mg/L'],
        ['TSS', '220 mg/L', '58 mg/L', '24 mg/L'],
        ['Amonia', '42 mg/L', '36 mg/L', '9 mg/L'],
      ]),
      S.cred('Sertifikasi', [cred('SKK Ahli Muda Teknik Lingkungan', 'LPJK', 2025)]),
    ],
  }),

  T('teknik-material', K, 'Teknik Metalurgi & Material', 'blueprint-arang', 'Mikrostruktur', 'Karakterisasi, proses material, dan analisis kegagalan.', {
    person: person('Yusuf Maulana, S.T.', 'Material engineer muda', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk QC material atau failure analysis' },
      'Saya suka menelusuri mengapa sebuah komponen patah, dari permukaan patahan sampai mikrostruktur di bawah mikroskop. Pengalaman saya di analisis kegagalan baut dan perlakuan panas baja.'),
    highlights: hl(['12', 'sampel analisis kegagalan'], ['SEM-EDS', 'karakterisasi'], ['+18%', 'kekerasan setelah perlakuan'], ['1', 'publikasi']),
    sections: [
      S.proj('Proyek', [
        proj('Analisis kegagalan baut pengikat conveyor', '2024', 'Magang', 'Pengamatan makro dan SEM permukaan patahan, uji kekerasan, dan komposisi kimia.', 'Kegagalan fatik akibat torsi pengencangan kurang; rekomendasi prosedur torsi baru.', { specs: [['Uji', 'Fraktografi, OES, kekerasan Vickers']] }),
        proj('Austempering baja AISI 4140', '2024', 'Tugas akhir', 'Variasi suhu austempering 300–400 °C dan pengaruhnya pada bainit dan ketangguhan.', 'Suhu 340 °C menghasilkan kombinasi kekerasan dan impak terbaik.'),
      ]),
      S.table('Hasil uji', ['Kondisi', 'Kekerasan (HV)', 'Impak (J)'], [
        ['As received', '298', '64'],
        ['Austemper 300 °C', '412', '38'],
        ['Austemper 340 °C', '352', '57'],
        ['Austemper 400 °C', '310', '71'],
      ]),
      S.pub('Publikasi', [pub('Maulana Y, dkk. Pengaruh suhu austempering pada ketangguhan baja AISI 4140.', 'Jurnal Metalurgi dan Material Indonesia', 2025)]),
    ],
  }),

  T('teknik-perkapalan', K, 'Teknik Perkapalan / Sistem Perkapalan', 'blueprint-navy', 'Rencana Garis', 'Desain kapal, stabilitas, dan proyek galangan.', {
    person: person('Ricky Pattiasina, S.T.', 'Naval architect muda', { univ: 'Universitas Pattimura', year: 'Lulus 2025', loc: 'Ambon', status: 'Terbuka untuk galangan atau konsultan desain kapal' },
      'Saya tumbuh melihat kapal kayu dibuat di pesisir Maluku. Di kuliah saya belajar menghitungnya: rencana garis, stabilitas, dan hambatan. Tugas akhir saya merancang kapal ikan fiberglass 10 GT.'),
    highlights: hl(['10 GT', 'kapal ikan rancangan'], ['IMO A.749', 'kriteria stabilitas terpenuhi'], ['3', 'bulan di galangan'], ['Maxsurf', 'desain']),
    sections: [
      S.proj('Desain', [
        proj('Kapal penangkap ikan fiberglass 10 GT', '2024', 'Tugas akhir', 'Rencana garis, rencana umum, konstruksi FRP, perhitungan hambatan dan stabilitas pada 6 kondisi muat.', 'Memenuhi kriteria stabilitas IMO untuk seluruh kondisi; kecepatan dinas 9 knot.', { specs: [['LOA', '14,2 m'], ['Lebar', '3,4 m'], ['Sarat', '1,1 m'], ['Mesin', '120 HP']] }),
      ]),
      S.exp('Kerja praktik', [exp('Jun–Agu 2024', 'Kerja praktik', 'Galangan kapal, Surabaya', ['Pengawasan pengelasan pelat lambung dan pengukuran ketebalan pelat kapal docking.'])]),
      S.skills('Keahlian', { Desain: ['Maxsurf', 'AutoCAD', 'Rhino'], Analisis: ['Stabilitas', 'Hambatan & propulsi'] }),
    ],
  }),

  T('teknik-dirgantara', K, 'Teknik Dirgantara', 'terminal-malam', 'Uji Terbang', 'Aerodinamika, struktur pesawat, dan proyek UAV.', {
    person: person('Kevin Aditya Wirawan, S.T.', 'Aerospace engineer muda', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk desain UAV atau MRO' },
      'Tim UAV kampus memberi saya pengalaman membawa desain dari CFD ke uji terbang. Saya bertanggung jawab atas sayap: aerodinamika, struktur, dan manufaktur komposit.'),
    highlights: hl(['74 menit', 'endurance UAV tim'], ['L/D 16,4', 'rasio angkat-hambat desain'], ['3', 'iterasi sayap'], ['Juara 2', 'kontes UAV nasional']),
    sections: [
      S.proj('Proyek', [
        proj('Sayap UAV fixed-wing pemetaan', '2024', 'Lead aerodinamika & struktur', 'Pemilihan airfoil, analisis XFLR5 dan CFD, struktur spar karbon, serta manufaktur vacuum bagging.', 'Endurance 74 menit, naik 22 menit dari generasi sebelumnya.', { tags: ['XFLR5', 'ANSYS Fluent', 'Komposit karbon'], specs: [['Bentang', '2,4 m'], ['MTOW', '6,8 kg']] }),
        proj('Analisis flutter sayap ringan', '2024', 'Tugas akhir', 'Model aeroelastik sederhana untuk menentukan kecepatan flutter.', 'Margin flutter 1,4× kecepatan maksimum.'),
      ]),
      S.exp('Pengalaman', [exp('Jul–Agu 2024', 'Kerja praktik', 'Perusahaan perawatan pesawat', ['Inspeksi non-destruktif struktur komposit dengan tap test dan ultrasonik.'])]),
      S.skills('Keahlian', { Analisis: ['CFD', 'FEA', 'MATLAB'], Manufaktur: ['Komposit karbon', 'CNC foam cutting'], Penerbangan: ['ArduPilot', 'Uji terbang'] }),
    ],
  }),

  T('teknik-fisika', K, 'Teknik Fisika', 'terminal-terang', 'Instrumentasi', 'Instrumentasi, akustik, energi, dan optik.', {
    person: person('Salsabila Zahra, S.T.', 'Instrumentation engineer', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk instrumentation atau energy engineer' },
      'Saya menyukai pekerjaan mengukur dengan benar: kalibrasi sensor, akuisisi data, dan analisis ketidakpastian. Tugas akhir saya mengukur dan memperbaiki akustik ruang kelas besar.'),
    highlights: hl(['2,1 → 0,9 s', 'waktu dengung setelah perbaikan'], ['STI 0,62', 'kejelasan ucapan'], ['4', 'sensor dikalibrasi'], ['1', 'publikasi']),
    sections: [
      S.proj('Proyek', [
        proj('Perbaikan akustik ruang kuliah 200 kursi', '2024', 'Tugas akhir', 'Pengukuran RT60 dengan metode impuls, simulasi ray tracing, dan rancangan panel penyerap dari serat kelapa.', 'RT60 turun dari 2,1 s ke 0,9 s; STI naik ke 0,62 (baik).', { tags: ['Odeon', 'REW', 'Python'], specs: [['Volume ruang', '1.450 m³'], ['Material', 'Panel serat kelapa 50 mm']] }),
        proj('Data logger suhu dan kelembapan untuk gudang', '2023', 'Tugas besar', 'Kalibrasi sensor terhadap standar laboratorium dan perhitungan ketidakpastian.', 'Ketidakpastian ±0,3 °C pada rentang 15–40 °C.'),
      ]),
      S.pub('Publikasi', [pub('Zahra S, dkk. Panel serat kelapa sebagai penyerap bunyi pada ruang kuliah.', 'Seminar Nasional Teknik Fisika', 2024)]),
      S.skills('Keahlian', { Instrumentasi: ['LabVIEW', 'Kalibrasi', 'Arduino'], Akustik: ['Odeon', 'REW'], Data: ['Python', 'MATLAB'] }),
    ],
  }),

  T('teknik-biomedis', K, 'Teknik Biomedik / Elektromedis', 'klinis-teal', 'Alat Medis', 'Alat kesehatan, kalibrasi, dan rekayasa biomedis.', {
    person: person('Michael Tanoto, S.T.', 'Biomedical engineer', { univ: 'Universitas Airlangga', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk teknisi elektromedis rumah sakit' },
      'Saya menjaga alat medis tetap akurat dan aman dipakai. Pengalaman saya di kalibrasi alat di rumah sakit dan merancang prototipe pemantau saturasi oksigen biaya rendah.'),
    highlights: hl(['146', 'alat dikalibrasi saat magang'], ['±2%', 'akurasi SpO₂ prototipe'], ['3', 'jenis alat dikuasai'], ['1', 'prototipe']),
    sections: [
      S.proj('Proyek', [
        proj('Pulse oximeter dengan notifikasi untuk puskesmas', '2024', 'Tugas akhir', 'Sensor MAX30102, algoritma rasio merah/inframerah, dan notifikasi bila SpO₂ di bawah 92%.', 'Selisih rata-rata 1,8% terhadap alat standar pada 30 subjek.', { specs: [['Uji', '30 subjek sehat, perbandingan Bland-Altman']] }),
      ]),
      S.exp('Magang', [exp('Jul–Sep 2024', 'Magang IPSRS', 'Rumah sakit tipe B, Surabaya', ['Kalibrasi tensimeter, infus pump, dan bedside monitor.', 'Pencatatan riwayat perawatan alat di sistem inventaris.'])]),
      S.table('Alat yang ditangani', ['Alat', 'Jumlah', 'Kegiatan'], [
        ['Tensimeter digital', '62', 'Kalibrasi & uji fungsi'],
        ['Infus pump', '38', 'Uji akurasi aliran'],
        ['Bedside monitor', '46', 'Uji keselamatan listrik'],
      ]),
      S.cred('Sertifikasi', [cred('Kalibrasi alat kesehatan', 'Balai pengamanan fasilitas kesehatan', 2024)]),
    ],
  }),
];
