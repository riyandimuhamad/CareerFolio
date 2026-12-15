import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'teknik';

export default [
  T('mekatronika', K, 'Teknik Mekatronika & Robotika', 'terminal-kuning', 'Aktuator', 'Robot, otomasi, dan integrasi mekanik–elektronik–program.', {
    person: person('Bima Sakti Nugroho, S.Tr.T.', 'Automation engineer', { univ: 'Politeknik Elektronika Negeri Surabaya', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk automation atau robotics engineer' },
      'Saya membangun mesin yang bergerak sendiri: dari memilih motor, menulis program PLC, sampai merapikan kabel di panel. Robot tim kontes kami mengajari saya bahwa kegagalan paling sering datang dari konektor longgar.'),
    highlights: hl(['Juara 2', 'kontes robot nasional'], ['−62%', 'waktu sortir manual'], ['PLC', 'Siemens & Omron'], ['3', 'mesin otomasi dibangun']),
    sections: [
      S.proj('Proyek', [
        proj('Konveyor sortir kemasan berdasarkan warna', '2024', 'Tugas akhir', 'Sensor warna, PLC, dan aktuator pneumatik untuk memisahkan 3 jenis kemasan di UMKM minuman.', 'Waktu sortir turun 62%; akurasi 98,4% pada 2.000 kemasan uji.', { tags: ['PLC Siemens S7-1200', 'HMI', 'Pneumatik'], specs: [['Kapasitas', '40 kemasan/menit']] }),
        proj('Robot lengan 4 sumbu', '2023', 'Programmer gerak', 'Kinematika balik dan perencanaan lintasan untuk robot ambil-taruh.', 'Repeatability ±1,2 mm.', { tags: ['ROS', 'C++', 'Servo'] }),
      ]),
      S.skills('Keahlian', { Otomasi: ['PLC', 'HMI/SCADA', 'Pneumatik'], Robotika: ['ROS', 'Kinematika', 'Kontrol PID'], Desain: ['SolidWorks', 'EPLAN'] }),
    ],
  }),

  T('teknik-telekomunikasi', K, 'Teknik Telekomunikasi', 'blueprint-navy', 'Sinyal', 'Jaringan seluler, transmisi, dan perencanaan cakupan.', {
    person: person('Yoga Pratama Saputra, S.T.', 'Radio network engineer', { univ: 'Universitas Telkom', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk RF engineer atau network planning' },
      'Saya merencanakan cakupan sinyal untuk daerah yang di peta terlihat kosong. Tugas akhir saya menghitung titik menara 4G untuk desa-desa di lereng pegunungan dengan biaya seminimal mungkin.'),
    highlights: hl(['92%', 'cakupan area simulasi'], ['7', 'site direncanakan'], ['−3 site', 'dibanding rencana awal'], ['Drive test', '120 km']),
    sections: [
      S.proj('Proyek', [proj('Perencanaan cakupan LTE daerah pegunungan', '2024', 'Tugas akhir', 'Model propagasi, peta elevasi, dan optimasi lokasi site dengan simulasi.', 'Cakupan 92% wilayah berpenduduk dengan 7 site, 3 lebih sedikit dari rencana awal.', { specs: [['Perangkat', 'Atoll, QGIS'], ['Frekuensi', '900 MHz'], ['Target RSRP', '≥ −105 dBm']] })]),
      S.exp('Magang', [exp('Jul–Sep 2024', 'Magang RF optimization', 'Penyedia layanan telekomunikasi', ['Drive test 120 km dan analisis log untuk penyesuaian tilt antena.'])]),
      S.cred('Sertifikasi', [cred('Fiber optic installation', 'Lembaga sertifikasi profesi', 2024)]),
    ],
  }),

  T('energi-terbarukan', K, 'Teknik Energi Terbarukan', 'metrik-zamrud', 'kWh', 'Perancangan PLTS, audit energi, dan analisis keekonomian.', {
    person: person('Aditya Ramadhan, S.T.', 'Engineer energi surya', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk EPC PLTS atau konsultan energi' },
      'Saya merancang PLTS atap dari survei bayangan sampai perhitungan balik modal. Desain saya untuk sebuah pesantren kini memasok hampir sepertiga kebutuhan listriknya.'),
    highlights: hl(['32 kWp', 'PLTS dirancang'], ['31%', 'kebutuhan listrik tertutup'], ['6,4 th', 'balik modal'], ['PVsyst', 'simulasi']),
    sections: [
      S.proj('Proyek', [proj('PLTS atap on-grid untuk pesantren', '2024', 'Tugas akhir', 'Survei beban dan bayangan, desain string, proteksi, dan simulasi produksi tahunan.', 'Produksi 44,6 MWh/tahun; menghemat tagihan 31%.', { specs: [['Kapasitas', '32 kWp, 58 modul'], ['Inverter', '2 × 15 kW'], ['Performance ratio', '0,79']] })]),
      S.table('Keekonomian', ['Komponen', 'Nilai'], [
        ['Biaya investasi', 'Rp448 juta'],
        ['Penghematan tahunan', 'Rp70 juta'],
        ['Simple payback', '6,4 tahun'],
      ]),
      S.cred('Sertifikasi', [cred('Instalatir PLTS', 'Lembaga sertifikasi ketenagalistrikan', 2024)]),
    ],
  }),

  T('teknik-kelautan', K, 'Teknik Kelautan', 'lapangan-laut', 'Pantai', 'Bangunan pantai dan lepas pantai, hidrodinamika, dan survei.', {
    person: person('Muhammad Fikri Azhari, S.T.', 'Coastal engineer', { univ: 'Institut Teknologi Sepuluh Nopember', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk konsultan pantai atau offshore' },
      'Saya merancang struktur yang harus bertahan dari gelombang setiap hari. Tugas akhir saya mendesain pemecah gelombang untuk pantai yang terkikis hampir dua meter per tahun.'),
    highlights: hl(['1,9 m/th', 'laju abrasi lokasi studi'], ['Hs 2,1 m', 'gelombang rencana'], ['3', 'alternatif dibandingkan'], ['MIKE 21', 'pemodelan']),
    sections: [
      S.proj('Proyek', [proj('Desain breakwater sejajar pantai', '2024', 'Tugas akhir', 'Hindcasting gelombang 10 tahun, pemodelan transpor sedimen, dan desain armor batu.', 'Alternatif terpilih mengurangi erosi 70% dalam simulasi 5 tahun.', { specs: [['Periode ulang', '50 tahun'], ['Armor', 'Batu 1,2 t, 2 lapis'], ['Model', 'MIKE 21 SW & ST']] })]),
      S.exp('Kerja praktik', [exp('2024', 'Kerja praktik', 'Konsultan rekayasa pantai', ['Survei batimetri dan pengolahan data pasang surut.'])]),
    ],
  }),

  T('teknik-transportasi', K, 'Teknik Transportasi / Perkeretaapian', 'swiss-ungu', 'Jadwal', 'Analisis lalu lintas, perencanaan angkutan, dan perkeretaapian.', {
    person: person('Rizka Amalia, S.Tr.T.', 'Perencana transportasi', { univ: 'Politeknik Transportasi Darat Indonesia', year: 'Lulus 2025', loc: 'Bekasi', status: 'Terbuka untuk dinas perhubungan atau konsultan transportasi' },
      'Saya menghitung kendaraan di persimpangan pukul enam pagi dan menyusun ulang lampu lalu lintas berdasarkan angka itu. Saya juga tertarik pada integrasi kereta komuter dengan angkutan pengumpan.'),
    highlights: hl(['−28%', 'tundaan simpang'], ['4.800', 'kendaraan dihitung per jam puncak'], ['2', 'rute pengumpan diusulkan'], ['Vissim', 'simulasi']),
    sections: [
      S.proj('Proyek', [proj('Optimasi lampu lalu lintas simpang empat', '2024', 'Tugas akhir', 'Survei volume dan antrean, perhitungan siklus dengan metode PKJI, dan simulasi mikro.', 'Tundaan rerata turun 28% dengan siklus 3 fase.', { specs: [['Metode', 'PKJI 2023'], ['Simulasi', 'PTV Vissim']] })]),
      S.table('Sebelum dan sesudah', ['Indikator', 'Eksisting', 'Usulan'], [
        ['Siklus', '160 s', '118 s'],
        ['Tundaan rerata', '74 s/kend', '53 s/kend'],
        ['Panjang antrean maks.', '310 m', '210 m'],
      ]),
      S.exp('Praktik', [exp('2024', 'Praktik kerja', 'Dinas perhubungan kota', ['Survei lalu lintas dan penyusunan laporan analisis dampak lalu lintas.'])]),
    ],
  }),

  T('teknik-otomotif', K, 'Teknik Otomotif', 'blueprint-arang', 'Bengkel', 'Diagnosis kendaraan, perawatan, dan proyek kendaraan listrik.', {
    person: person('Fajar Setiawan, S.Tr.T.', 'Teknisi otomotif', { univ: 'Politeknik Negeri Jakarta', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk service advisor atau teknisi kendaraan listrik' },
      'Saya mendiagnosis mesin dengan scanner dan telinga. Proyek akhir saya mengonversi sepeda motor bensin menjadi listrik, termasuk menghitung baterai dan sistem pengamannya.'),
    highlights: hl(['68 km', 'jarak tempuh motor konversi'], ['120', 'kendaraan diservis (magang)'], ['OBD-II', 'diagnosis'], ['BNSP', 'sertifikat teknisi']),
    sections: [
      S.proj('Proyek', [proj('Konversi motor bensin ke listrik', '2024', 'Tugas akhir', 'Motor BLDC hub 2 kW, baterai LiFePO4 72 V, BMS, dan pengujian jalan.', 'Jarak tempuh 68 km per pengisian dengan biaya energi Rp4.500.', { specs: [['Motor', 'BLDC hub 2 kW'], ['Baterai', 'LiFePO4 72 V 30 Ah'], ['Kecepatan maks.', '72 km/jam']] })]),
      S.exp('Magang', [exp('Jul–Des 2024', 'Teknisi magang', 'Bengkel resmi kendaraan penumpang', ['Servis berkala, diagnosis kode kesalahan, dan tune-up injeksi untuk 120 kendaraan.'])]),
      S.cred('Sertifikasi', [cred('Teknisi otomotif kendaraan ringan', 'BNSP', 2024)]),
    ],
  }),

  T('teknik-tekstil', K, 'Teknik / Teknologi Tekstil', 'studio-ungu', 'Benang', 'Proses tekstil, mutu kain, dan produksi berkelanjutan.', {
    person: person('Intan Permatasari, S.Tr.T.', 'Textile process engineer', { univ: 'Politeknik STTT Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk QC atau process engineer pabrik tekstil' },
      'Saya bekerja di bagian pencelupan, tempat warna kain harus sama dari gulungan pertama sampai terakhir. Riset saya mengurangi pemakaian air pada proses celup tanpa mengorbankan ketahanan luntur.'),
    sections: [
      S.works('Pekerjaan pilihan', [
        { title: 'Pencelupan hemat air rasio 1:6', year: 2024, medium: 'Riset proses, kain katun', place: 'Tugas akhir', note: 'Pemakaian air turun 33% dengan ketahanan luntur tetap nilai 4–5.', role: 'Peneliti' },
        { title: 'Pengendalian beda warna antar lot', year: 2024, medium: 'Spektrofotometer, ΔE', place: 'Magang pabrik pencelupan', note: 'Penolakan lot karena beda warna turun dari 7% ke 3%.', role: 'QC magang' },
        { title: 'Pewarna alam dari kulit kayu mahoni', year: 2023, medium: 'Eksperimen laboratorium', place: 'Kelompok riset', role: 'Anggota' },
      ]),
      S.skills('Keahlian', { Proses: ['Pencelupan', 'Penyempurnaan', 'Pengujian kain'], Alat: ['Spektrofotometer', 'Datacolor'] }),
    ],
  }),

  T('teknik-nuklir', K, 'Teknik Nuklir', 'terminal-malam', 'Reaktor', 'Fisika reaktor, proteksi radiasi, dan analisis keselamatan.', {
    person: person('Hafidz Nur Ihsan, S.T.', 'Nuclear engineer muda', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk riset atau proteksi radiasi' },
      'Saya mempelajari teras reaktor lewat simulasi Monte Carlo dan bekerja dengan aturan proteksi radiasi yang ketat. Teliti dan disiplin prosedur adalah bagian dari pekerjaan, bukan pilihan.'),
    highlights: hl(['k-eff 1,0021', 'hasil simulasi teras'], ['PPR', 'pelatihan petugas proteksi radiasi'], ['3', 'bulan magang laboratorium'], ['OpenMC', 'simulasi']),
    sections: [
      S.proj('Proyek', [proj('Analisis neutronik teras reaktor riset dengan bahan bakar baru', '2024', 'Tugas akhir', 'Pemodelan 3D teras, perhitungan k-eff, distribusi daya, dan koefisien reaktivitas.', 'Konfigurasi usulan memenuhi batas faktor puncak daya.', { tags: ['OpenMC', 'Python'], specs: [['Pustaka data', 'ENDF/B-VIII.0'], ['Partikel', '10⁸ histori']] })]),
      S.exp('Magang', [exp('2024', 'Magang', 'Laboratorium riset teknologi nuklir', ['Pengukuran laju dosis dan pencatatan dosimetri personel.'])]),
      S.cred('Pelatihan', [cred('Petugas proteksi radiasi (pelatihan)', 'Lembaga diklat nuklir', 2024)]),
    ],
  }),

  T('teknik-bioproses', K, 'Teknik Bioproses', 'klinis-hijau', 'Fermentor', 'Fermentasi, scale-up, dan hilirisasi bioproduk.', {
    person: person('Kezia Natalia, S.T.', 'Bioprocess engineer', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk R&D fermentasi atau QC farmasi' },
      'Saya membawa proses fermentasi dari labu Erlenmeyer ke fermentor 5 liter. Masalah terbesar selalu ada di skala: oksigen, buih, dan kontaminasi.'),
    highlights: hl(['5 L', 'skala fermentor'], ['+41%', 'titer enzim setelah optimasi'], ['RSM', 'desain eksperimen'], ['CPOB', 'pelatihan']),
    sections: [
      S.proj('Proyek', [proj('Produksi enzim xilanase dari tongkol jagung', '2024', 'Tugas akhir', 'Optimasi media dengan response surface methodology, lalu scale-up ke fermentor 5 L dengan kendali DO.', 'Titer enzim naik 41% dari kondisi awal; stabil di skala 5 L.', { specs: [['Mikroba', 'Aspergillus niger'], ['Kendali', 'pH 5,0, DO ≥ 30%']] })]),
      S.cred('Pelatihan', [cred('Cara Pembuatan Obat yang Baik (CPOB) dasar', 'Lembaga pelatihan farmasi', 2024)]),
      S.skills('Keahlian', { Proses: ['Fermentasi', 'Scale-up', 'Hilirisasi'], Data: ['Design-Expert', 'SuperPro Designer'] }),
    ],
  }),

  T('teknik-manufaktur', K, 'Teknik Manufaktur / Produksi', 'blueprint-merah', 'Toleransi', 'Proses permesinan, CNC, dan pengendalian mutu produksi.', {
    person: person('Dedi Kurniawan, S.Tr.T.', 'Manufacturing engineer', { univ: 'Politeknik Manufaktur Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk manufacturing atau CNC programmer' },
      'Saya menulis program CNC, menyiapkan fixture, dan memastikan komponen keluar mesin dalam toleransi. Proyek magang saya memangkas waktu setup dengan fixture modular.'),
    highlights: hl(['±0,02 mm', 'toleransi kritis'], ['−45%', 'waktu setup'], ['Cpk 1,48', 'kapabilitas proses'], ['CAM', 'Mastercam']),
    sections: [
      S.proj('Proyek', [proj('Fixture modular untuk housing pompa', '2024', 'Magang & tugas akhir', 'Desain fixture dengan locating 3-2-1 dan clamping cepat, uji pada 300 komponen.', 'Waktu setup turun 45%; Cpk diameter bore naik dari 1,12 ke 1,48.', { specs: [['Mesin', 'CNC machining center 3 sumbu'], ['Material', 'Aluminium ADC12']] })]),
      S.exp('Magang', [exp('2024', 'Manufacturing engineer magang', 'Pabrik komponen pompa', ['Pemrograman CAM dan inspeksi dengan CMM.'])]),
      S.cred('Sertifikasi', [cred('Operator CNC milling', 'BNSP', 2024)]),
    ],
  }),

  T('teknik-grafika', K, 'Teknik Grafika & Penerbitan', 'editorial-bata', 'Cetak', 'Produksi cetak, manajemen warna, dan penerbitan.', {
    person: person('Lutfiah Azzahra, S.Tr.T.', 'Production planner percetakan', { univ: 'Politeknik Negeri Jakarta', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk percetakan atau penerbit' },
      'Saya memastikan warna di layar desainer sama dengan warna di kertas. Pengalaman saya di prepress, kalibrasi warna, dan perencanaan produksi buku.'),
    highlights: hl(['ΔE < 3', 'target akurasi warna'], ['48', 'judul buku diproduksi (magang)'], ['−12%', 'kertas terbuang'], ['G7', 'pelatihan kalibrasi']),
    sections: [
      S.proj('Pekerjaan', [proj('Standardisasi warna mesin cetak offset', '2024', 'Tugas akhir', 'Kalibrasi kurva dengan metode G7 dan pemantauan densitas tinta per lembar.', 'Beda warna rerata turun dari ΔE 5,8 menjadi 2,4; waste kertas turun 12%.')]),
      S.exp('Magang', [exp('2024', 'Staf PPIC magang', 'Percetakan buku', ['Jadwal produksi 48 judul dan pengecekan proof sebelum naik cetak.'])]),
      S.skills('Keahlian', { Prepress: ['Imposisi', 'Manajemen warna', 'Preflight PDF'], Alat: ['InDesign', 'Acrobat', 'Spektrofotometer'] }),
    ],
  }),

  T('aeronautika', K, 'Teknik Pesawat Udara (Perawatan)', 'blueprint-navy', 'Logbook', 'Perawatan pesawat, inspeksi, dan dokumentasi kelaikan udara.', {
    person: person('Rangga Pradipta, S.Tr.', 'Aircraft maintenance engineer', { univ: 'Politeknik Penerbangan Indonesia Curug', year: 'Lulus 2025', loc: 'Tangerang', status: 'Terbuka untuk MRO atau maskapai' },
      'Saya bekerja dengan manual perawatan yang setiap langkahnya harus ditandatangani. Selama on the job training saya ikut inspeksi A-check dan penggantian roda di hanggar malam hari.'),
    highlights: hl(['6 bulan', 'OJT di hanggar'], ['14', 'A-check didampingi'], ['B1', 'kategori lisensi (dalam proses)'], ['0', 'temuan audit logbook']),
    sections: [
      S.exp('On the job training', [exp('2024', 'Teknisi OJT', 'Perusahaan perawatan pesawat, Tangerang', ['A-check pesawat narrow-body: inspeksi visual, pelumasan, dan penggantian roda.', 'Pengisian task card dan logbook sesuai prosedur perusahaan.'])]),
      S.table('Pekerjaan tercatat', ['Jenis pekerjaan', 'Jumlah'], [
        ['Inspeksi A-check', '14'],
        ['Penggantian roda dan rem', '9'],
        ['Inspeksi borescope (asisten)', '3'],
      ]),
      S.cred('Sertifikasi', [cred('Basic Aircraft Maintenance Training', 'Organisasi pelatihan bersertifikat', 2025), cred('Human Factors', 'Organisasi pelatihan bersertifikat', 2024)]),
    ],
  }),

  T('nautika', K, 'Nautika (Pelayaran)', 'metrik-navy', 'Anjungan', 'Pengalaman berlayar, navigasi, dan sertifikat pelaut.', {
    person: person('Kristian Sapulette, S.Tr.Pel.', 'Perwira jaga dek (ANT-III)', { univ: 'Politeknik Ilmu Pelayaran Makassar', year: 'Lulus 2025', loc: 'Makassar', status: 'Siap bergabung sebagai mualim III' },
      'Satu tahun praktik laut di kapal kontainer domestik membuat saya terbiasa dengan jam jaga, peta elektronik, dan bongkar muat di pelabuhan yang sibuk. Keselamatan di anjungan adalah urusan setiap menit.'),
    highlights: hl(['12 bulan', 'praktik laut'], ['38', 'pelabuhan disinggahi'], ['ANT-III', 'ijazah keahlian'], ['ECDIS', 'sertifikat']),
    sections: [
      S.exp('Praktik laut', [exp('2023–2024', 'Kadet dek', 'Kapal kontainer domestik 1.000 TEU', ['Jaga navigasi bersama mualim, plotting posisi, dan pengisian log book.', 'Pengawasan bongkar muat dan perhitungan stabilitas sederhana.'])]),
      S.cred('Sertifikat pelaut', [cred('Ahli Nautika Tingkat III', 'Kementerian Perhubungan', 2025), cred('ECDIS', 'Lembaga diklat pelayaran', 2025), cred('Basic Safety Training', 'Lembaga diklat pelayaran', 2023), cred('GMDSS-GOC', 'Lembaga diklat pelayaran', 2025)]),
      S.skills('Keahlian', { Navigasi: ['ECDIS', 'Radar/ARPA', 'Pasang surut'], Kargo: ['Bongkar muat kontainer', 'Lashing'] }),
    ],
  }),

  T('teknika', K, 'Teknika (Permesinan Kapal)', 'blueprint-tembaga', 'Kamar Mesin', 'Perawatan mesin kapal, jaga mesin, dan sertifikat pelaut.', {
    person: person('Arya Wicaksana, S.Tr.Pel.', 'Masinis (ATT-III)', { univ: 'Politeknik Ilmu Pelayaran Semarang', year: 'Lulus 2025', loc: 'Semarang', status: 'Siap bergabung sebagai masinis III' },
      'Saya menjalani praktik laut di kamar mesin kapal tanker: suhu tinggi, suara keras, dan jadwal perawatan yang tidak boleh terlewat. Saya teliti mencatat jam kerja mesin dan membaca tren temperatur gas buang.'),
    highlights: hl(['12 bulan', 'praktik laut'], ['2', 'overhaul mesin bantu'], ['ATT-III', 'ijazah keahlian'], ['PMS', 'sistem perawatan terencana']),
    sections: [
      S.exp('Praktik laut', [exp('2023–2024', 'Kadet mesin', 'Kapal tanker produk 6.500 DWT', ['Jaga mesin, pencatatan parameter, dan perawatan purifier.', 'Membantu overhaul 2 mesin bantu (generator) sesuai manual.'])]),
      S.cred('Sertifikat pelaut', [cred('Ahli Teknika Tingkat III', 'Kementerian Perhubungan', 2025), cred('Basic Safety Training', 'Lembaga diklat pelayaran', 2023), cred('Engine Room Resource Management', 'Lembaga diklat pelayaran', 2025)]),
      S.skills('Keahlian', { Mesin: ['Mesin diesel', 'Purifier', 'Pompa & kompresor'], Sistem: ['Planned maintenance system', 'Pencatatan engine log'] }),
    ],
  }),
];
