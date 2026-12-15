import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'mipa';

export default [
  T('matematika', K, 'Matematika', 'akademik-klasik', 'Teorema', 'Riset, pengajaran, dan pemodelan dengan gaya akademik yang tenang.', {
    person: person('Fajar Nugraha, S.Mat.', 'Matematikawan, minat pemodelan dan optimasi', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Melanjutkan S2 atau analis kuantitatif' },
      'Saya menyukai matematika yang bisa dipakai: model penyebaran penyakit, rute kendaraan, dan penjadwalan. Selain riset, saya mengajar olimpiade matematika untuk siswa SMA sejak tahun kedua kuliah.'),
    highlights: hl(['3,86', 'IPK'], ['Medali perak', 'ONMIPA tingkat nasional'], ['2', 'publikasi'], ['40+', 'siswa olimpiade dibimbing']),
    sections: [
      S.text('Minat penelitian', ['Sistem dinamik dan teori kendali optimal, terutama untuk model epidemiologi dengan intervensi bertahap. Saya juga tertarik pada optimasi kombinatorik untuk masalah logistik skala kecil.']),
      S.pub('Publikasi', [
        pub('Nugraha F, Susanti Y. Kendali optimal vaksinasi pada model SEIR dengan penurunan imunitas.', 'Jurnal Matematika Terapan', 2025),
        pub('Nugraha F, dkk. Heuristik penjadwalan ujian dengan pewarnaan graf berbobot.', 'Prosiding Seminar Nasional Matematika', 2024),
      ]),
      S.exp('Pengalaman', [
        exp('2022–2025', 'Pelatih olimpiade matematika', 'Lembaga bimbingan, Yogyakarta', ['Menyusun modul kombinatorik dan teori bilangan; 6 siswa lolos tingkat nasional.']),
        exp('2024', 'Asisten dosen Analisis Real', 'Departemen Matematika', ['Memimpin sesi responsi dan memeriksa bukti mahasiswa.']),
      ]),
      S.skills('Keahlian', { Matematika: ['Persamaan diferensial', 'Optimasi', 'Teori graf'], Komputasi: ['Python', 'MATLAB', 'LaTeX'] }),
    ],
  }),

  T('statistika', K, 'Statistika', 'metrik-anggur', 'Sampel', 'Survei, analisis data, dan pemodelan statistik.', {
    person: person('Putri Ayu Lestari, S.Stat.', 'Statistisi, minat survei dan data resmi', { univ: 'Politeknik Statistika STIS', year: 'Lulus 2025', loc: 'Jakarta', status: 'Statistisi ahli pertama / analis data' },
      'Saya terbiasa dengan seluruh siklus survei: rancangan sampel, kuesioner, pengolahan, sampai menulis angka yang bisa dipertanggungjawabkan. Skripsi saya mengestimasi kemiskinan tingkat kecamatan dengan small area estimation.'),
    highlights: hl(['RSE <25%', 'estimasi kecamatan'], ['1.240', 'rumah tangga dicacah'], ['3', 'survei lapangan'], ['R & Stata', 'alat utama']),
    sections: [
      S.proj('Proyek', [
        proj('Small area estimation kemiskinan kecamatan', '2024', 'Skripsi', 'Model Fay-Herriot dengan kovariat podes dan citra lampu malam untuk 64 kecamatan.', 'RSE turun dari 38% (langsung) menjadi rata-rata 19%.', { specs: [['Metode', 'EBLUP Fay-Herriot'], ['Perangkat', 'R (sae)']] }),
        proj('Praktik kerja lapangan survei rumah tangga', '2023', 'Pencacah & pengawas', 'Pencacahan 1.240 rumah tangga dengan CAPI dan validasi isian harian.', 'Tingkat respons 96,8%.'),
      ]),
      S.table('Perbandingan presisi estimasi', ['Metode', 'RSE rata-rata', 'Kecamatan RSE >25%'], [
        ['Estimasi langsung', '38,2%', '41 dari 64'],
        ['EBLUP Fay-Herriot', '19,1%', '9 dari 64'],
      ]),
      S.skills('Keahlian', { Metode: ['Survei sampel', 'Regresi', 'Analisis multivariat', 'SAE'], Alat: ['R', 'Stata', 'SPSS', 'CSPro'] }),
    ],
  }),

  T('fisika', K, 'Fisika', 'akademik-biru', 'Eksperimen', 'Eksperimen, simulasi, dan publikasi fisika.', {
    person: person('Ahmad Zaki Mubarok, S.Si.', 'Fisikawan, minat material fungsional', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Melanjutkan studi atau asisten peneliti' },
      'Saya bekerja di laboratorium fisika material, menyintesis lapisan tipis dan mengukur sifat optiknya. Di sela itu saya menulis simulasi kecil untuk memeriksa apakah data eksperimen masuk akal.'),
    highlights: hl(['3,72', 'IPK'], ['1', 'artikel jurnal internasional (penulis kedua)'], ['XRD, UV-Vis', 'karakterisasi'], ['2', 'tahun asisten lab']),
    sections: [
      S.text('Minat penelitian', ['Lapisan tipis oksida logam untuk sel surya dan fotokatalis, serta simulasi sifat elektronik dengan teori fungsional kerapatan.']),
      S.pub('Publikasi', [
        pub('Pratiwi R, Mubarok AZ, Hidayat T. Band gap tuning of Cu-doped ZnO thin films by sol-gel spin coating.', 'Jurnal fisika material terindeks internasional', 2025),
        pub('Mubarok AZ. Simulasi Monte Carlo difusi atom pada permukaan kristal.', 'Prosiding Seminar Nasional Fisika', 2024),
      ]),
      S.table('Hasil karakterisasi', ['Doping Cu', 'Band gap (eV)', 'Ukuran kristal (nm)'], [
        ['0%', '3,27', '28'],
        ['2%', '3,19', '24'],
        ['4%', '3,08', '21'],
      ]),
      S.skills('Keahlian', { Eksperimen: ['Sol-gel', 'XRD', 'UV-Vis'], Komputasi: ['Python', 'Quantum ESPRESSO', 'Origin'] }),
    ],
  }),

  T('kimia', K, 'Kimia', 'klinis-plum', 'Spektrum', 'Sintesis, analisis instrumen, dan keselamatan laboratorium.', {
    person: person('Melati Kusumawardani, S.Si.', 'Analis kimia', { univ: 'Universitas Padjadjaran', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk analis laboratorium atau QC' },
      'Saya teliti dalam pekerjaan laboratorium: validasi metode, kurva kalibrasi, dan buku catatan yang bisa diikuti orang lain. Skripsi saya mengembangkan metode HPLC untuk kafein dalam minuman kemasan.'),
    highlights: hl(['R² 0,9996', 'linearitas metode'], ['98,6%', 'perolehan kembali'], ['HPLC, AAS', 'instrumen'], ['ISO 17025', 'pelatihan']),
    sections: [
      S.proj('Penelitian', [
        proj('Validasi metode HPLC untuk kafein', '2024', 'Skripsi', 'Kolom C18, fase gerak metanol-air, deteksi UV 273 nm. Parameter linearitas, presisi, akurasi, LOD, dan LOQ.', 'Metode valid dan diterapkan pada 12 merek minuman.', { specs: [['LOD', '0,12 mg/L'], ['Presisi', 'RSD 0,8%']] }),
        proj('Sintesis zeolit dari abu sekam padi', '2023', 'Riset kelompok', 'Sintesis hidrotermal dan uji kapasitas tukar kation.', 'Zeolit tipe A terbentuk dengan KTK 2,9 meq/g.'),
      ]),
      S.table('Validasi metode', ['Parameter', 'Hasil', 'Syarat'], [
        ['Linearitas', 'R² 0,9996', '≥ 0,999'],
        ['Akurasi', '98,6%', '95–105%'],
        ['Presisi', 'RSD 0,8%', '≤ 2%'],
      ]),
      S.exp('Magang', [exp('Jul–Agu 2024', 'Magang analis', 'Laboratorium pengujian terakreditasi', ['Analisis logam berat air dengan AAS dan pencatatan sesuai SOP mutu.'])]),
      S.cred('Pelatihan', [cred('Pemahaman ISO/IEC 17025:2017', 'Lembaga pelatihan mutu', 2024), cred('Keselamatan laboratorium kimia', 'Fakultas MIPA', 2023)]),
    ],
  }),

  T('astronomi', K, 'Astronomi', 'editorial-malam', 'Langit Malam', 'Observasi, analisis data astronomi, dan komunikasi sains.', {
    person: person('Nadhira Azzahra, S.Si.', 'Astronom muda', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Melanjutkan studi pascasarjana' },
      'Saya mengamati bintang variabel dengan teleskop kecil dan menganalisis kurva cahayanya dengan Python. Di akhir pekan saya memandu malam pengamatan publik dan menulis untuk rubrik sains populer.'),
    highlights: hl(['146', 'malam observasi'], ['3', 'bintang variabel dianalisis'], ['2.000+', 'pengunjung malam publik'], ['1', 'publikasi']),
    sections: [
      S.text('Minat penelitian', ['Fotometri bintang variabel, terutama bintang biner gerhana, dan pemanfaatan data survei langit terbuka untuk riset mahasiswa.']),
      S.proj('Riset & observasi', [
        proj('Kurva cahaya biner gerhana tipe W UMa', '2024', 'Tugas akhir', 'Fotometri diferensial dari 38 malam dengan teleskop 20 cm dan CCD, dilengkapi data survei.', 'Periode orbit dan rasio massa ditentukan; perubahan periode terdeteksi.', { specs: [['Instrumen', 'Teleskop 20 cm, CCD, filter V'], ['Analisis', 'Python (astropy), PHOEBE']] }),
      ]),
      S.exp('Komunikasi sains', [exp('2022–2025', 'Pemandu malam publik', 'Observatorium', ['Memandu pengamatan Bulan dan planet untuk pelajar dan umum.']), exp('2024', 'Penulis tamu', 'Rubrik sains media daring', ['Menulis 8 artikel tentang fenomena langit bulanan.'])]),
      S.pub('Publikasi', [pub('Azzahra N, dkk. Photometric analysis of a W UMa-type eclipsing binary.', 'Jurnal astronomi regional', 2025)]),
    ],
  }),

  T('geofisika', K, 'Geofisika', 'lapangan-batu', 'Penampang', 'Akuisisi data lapangan, pengolahan, dan interpretasi bawah permukaan.', {
    person: person('Reza Firmansyah, S.Si.', 'Geofisikawan', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk geophysicist eksplorasi atau mitigasi bencana' },
      'Saya mengukur bawah permukaan tanpa menggali: resistivitas, gravitasi, dan seismik. Tugas akhir saya memetakan bidang gelincir longsor di perbukitan Kulon Progo dengan geolistrik 2D.'),
    highlights: hl(['8', 'lintasan geolistrik'], ['1.280 m', 'total panjang lintasan'], ['12 m', 'kedalaman bidang gelincir'], ['Res2DInv', 'inversi']),
    sections: [
      S.proj('Survei', [
        proj('Identifikasi bidang gelincir dengan resistivitas 2D', '2024', 'Tugas akhir', 'Konfigurasi Wenner-Schlumberger, spasi 5 m, 8 lintasan; inversi dan korelasi dengan data bor.', 'Bidang gelincir pada kontak lempung jenuh air di kedalaman 8–12 m.', { specs: [['Alat', 'Resistivity meter multi-elektroda'], ['RMS error', '3,1–5,4%']] }),
        proj('Survei gravitasi cekungan', '2023', 'Anggota tim', 'Akuisisi 120 titik gravitasi, koreksi Bouguer, dan pemisahan anomali regional-residual.', 'Model 2,5D menunjukkan ketebalan sedimen hingga 1,4 km.'),
      ]),
      S.table('Interpretasi nilai resistivitas', ['Rentang (Ωm)', 'Interpretasi'], [
        ['< 20', 'Lempung jenuh air (bidang gelincir)'],
        ['20–100', 'Lempung pasiran'],
        ['> 100', 'Breksi andesit lapuk'],
      ]),
      S.skills('Keahlian', { Lapangan: ['Geolistrik', 'Gravitasi', 'Seismik refraksi'], Data: ['Res2DInv', 'Oasis montaj', 'Python'] }),
    ],
  }),

  T('aktuaria', K, 'Aktuaria', 'metrik-navy', 'Cadangan', 'Perhitungan aktuaria, ujian profesi, dan pemodelan risiko.', {
    person: person('Christian Halim, S.Akt.', 'Aktuaris muda', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk actuarial analyst' },
      'Saya menghitung janji jangka panjang: premi, cadangan, dan risiko yang baru terlihat puluhan tahun lagi. Sudah lulus 4 ujian profesi aktuaria dan terbiasa membangun model di Excel maupun R.'),
    highlights: hl(['4', 'ujian PAI lulus'], ['3,68', 'IPK'], ['1', 'magang asuransi jiwa'], ['R & VBA', 'pemodelan']),
    sections: [
      S.cred('Ujian profesi', [
        cred('A10 Matematika Keuangan', 'Persatuan Aktuaris Indonesia', 2023),
        cred('A20 Probabilitas dan Statistika', 'Persatuan Aktuaris Indonesia', 2023),
        cred('A50 Metoda Statistika', 'Persatuan Aktuaris Indonesia', 2024),
        cred('A60 Matematika Aktuaria', 'Persatuan Aktuaris Indonesia', 2025),
      ]),
      S.proj('Proyek', [
        proj('Cadangan premi asuransi dwiguna dengan tabel mortalita Indonesia', '2024', 'Tugas akhir', 'Perbandingan metode prospektif dan Zillmer untuk produk dwiguna 10–20 tahun.', 'Zillmer menurunkan cadangan awal 14% dengan kecukupan tetap terjaga.', { specs: [['Tabel', 'TMI IV'], ['Bunga teknis', '4,5%']] }),
        proj('Model IBNR klaim kesehatan', '2024', 'Magang', 'Chain ladder dan Bornhuetter-Ferguson untuk klaim rawat inap 3 tahun.', 'Estimasi IBNR dipakai sebagai pembanding laporan kuartalan.'),
      ]),
      S.exp('Magang', [exp('Jun–Agu 2024', 'Actuarial intern', 'Perusahaan asuransi jiwa, Jakarta', ['Rekonsiliasi data polis dan uji kecukupan cadangan.'])]),
    ],
  }),

  T('meteorologi', K, 'Meteorologi & Klimatologi', 'metrik-baja', 'Cuaca', 'Analisis cuaca dan iklim dengan data dan prakiraan.', {
    person: person('Yogi Prasetyo, S.Tr.Met.', 'Prakirawan cuaca muda', { univ: 'Sekolah Tinggi Meteorologi Klimatologi dan Geofisika', year: 'Lulus 2025', loc: 'Tangerang Selatan', status: 'Terbuka untuk prakirawan atau analis iklim' },
      'Saya membaca citra radar dan satelit untuk memutuskan peringatan dini dalam hitungan menit. Tugas akhir saya memverifikasi prakiraan hujan lebat model cuaca numerik di Jabodetabek.'),
    highlights: hl(['180', 'jam dinas prakiraan'], ['0,64', 'skor POD hujan lebat'], ['WRF', 'model numerik'], ['24', 'peringatan dini disusun']),
    sections: [
      S.proj('Proyek', [
        proj('Verifikasi prakiraan hujan lebat WRF', '2024', 'Tugas akhir', 'Perbandingan output WRF resolusi 3 km dengan 86 pos hujan selama musim hujan.', 'POD 0,64 dan FAR 0,41; skema mikrofisika terbaik direkomendasikan.', { specs: [['Domain', '9 km → 3 km'], ['Skor', 'POD, FAR, CSI']] }),
      ]),
      S.table('Skor verifikasi per skema', ['Skema', 'POD', 'FAR', 'CSI'], [
        ['Lin', '0,58', '0,47', '0,38'],
        ['WSM6', '0,64', '0,41', '0,44'],
        ['Thompson', '0,61', '0,43', '0,41'],
      ]),
      S.exp('Praktik', [exp('2024', 'Praktik prakirawan', 'Stasiun meteorologi bandara', ['Pengamatan sinoptik per jam, METAR, dan briefing cuaca penerbangan.'])]),
      S.skills('Keahlian', { Analisis: ['Analisis sinoptik', 'Citra radar & satelit'], Data: ['Python (xarray)', 'GrADS', 'WRF'] }),
    ],
  }),

  T('biokimia', K, 'Biokimia / Bioteknologi', 'akademik-hijau', 'Enzim', 'Riset laboratorium biokimia dan bioteknologi.', {
    person: person('Clarissa Wijaya, S.Si.', 'Peneliti muda bioteknologi', { univ: 'Institut Pertanian Bogor', year: 'Lulus 2025', loc: 'Bogor', status: 'Asisten peneliti atau R&D bioproses' },
      'Saya bekerja dengan enzim: mengisolasi, memurnikan, lalu mengukur aktivitasnya. Skripsi saya mencari enzim selulase dari bakteri tanah gambut untuk mengolah limbah pertanian.'),
    highlights: hl(['42', 'isolat bakteri disaring'], ['3,6×', 'kenaikan aktivitas setelah pemurnian'], ['SDS-PAGE', 'karakterisasi'], ['1', 'publikasi']),
    sections: [
      S.proj('Penelitian', [
        proj('Selulase dari bakteri tanah gambut', '2024', 'Skripsi', 'Skrining 42 isolat pada media CMC, optimasi suhu dan pH, pemurnian dengan presipitasi amonium sulfat dan kromatografi.', 'Isolat GP-17 stabil pada 50 °C; aktivitas spesifik naik 3,6 kali.', { specs: [['Uji', 'Metode DNS'], ['Identifikasi', '16S rRNA']] }),
      ]),
      S.table('Tahap pemurnian', ['Tahap', 'Aktivitas spesifik (U/mg)', 'Rendemen'], [
        ['Ekstrak kasar', '1,8', '100%'],
        ['Amonium sulfat 60%', '3,9', '64%'],
        ['Kromatografi penukar ion', '6,5', '31%'],
      ]),
      S.pub('Publikasi', [pub('Wijaya C, dkk. Isolasi bakteri selulolitik termostabil dari tanah gambut Riau.', 'Jurnal Bioteknologi Indonesia', 2025)]),
      S.skills('Keahlian', { Laboratorium: ['Kultur mikroba', 'Pemurnian protein', 'SDS-PAGE', 'PCR'], Data: ['ImageJ', 'GraphPad Prism'] }),
    ],
  }),
];
