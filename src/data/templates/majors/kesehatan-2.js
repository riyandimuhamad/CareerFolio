import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'kesehatan';

export default [
  T('terapi-gigi', K, 'Terapi Gigi / Kesehatan Gigi', 'klinis-langit', 'Senyum Sekolah', 'Pelayanan asuhan kesehatan gigi, UKGS, dan penyuluhan.', {
    person: person('Ratna Sari Dewi, S.Tr.Kes.', 'Terapis gigi dan mulut', { univ: 'Poltekkes Kemenkes Jakarta I', year: 'Lulus 2025', loc: 'Jakarta Timur', status: 'Terbuka untuk puskesmas atau klinik gigi' },
      'Pekerjaan saya paling banyak terjadi di ruang UKS: memeriksa gigi anak satu per satu, mencatat indeks karies, lalu mengajari cara menyikat gigi dengan cermin kecil. Di klinik, saya membantu scaling dan penambalan sederhana sesuai kewenangan.'),
    highlights: hl(['1.140', 'siswa diperiksa UKGS'], ['3,8 → 2,9', 'rerata def-t kelas binaan'], ['86', 'tindakan scaling'], ['9', 'sekolah dasar mitra']),
    sections: [
      S.exp('Praktik', [
        exp('Jan–Jun 2024', 'Praktik kerja lapangan', 'Puskesmas kecamatan, Jakarta Timur', ['Pemeriksaan dan pencatatan status gigi 1.140 siswa di 9 SD.', 'Sikat gigi massal dan pemberian fluor pernis atas persetujuan orang tua.']),
        exp('2023', 'Praktik klinik', 'Klinik gigi pendidikan', ['Scaling, pit and fissure sealant, dan penambalan ART di bawah supervisi.']),
      ]),
      S.table('Hasil UKGS kelas binaan', ['Indikator', 'Awal tahun', 'Akhir tahun'], [
        ['Rerata def-t', '3,8', '2,9'],
        ['Indeks plak (PHP)', '2,6', '1,7'],
        ['Siswa menyikat gigi 2× sehari', '41%', '72%'],
      ]),
      S.cred('Sertifikasi', [cred('Uji kompetensi terapis gigi dan mulut', 'Kemenkes RI', 2025), cred('Pengendalian infeksi di praktik gigi', 'Rumah sakit pendidikan', 2024)]),
    ],
  }),

  T('okupasi-terapi', K, 'Okupasi Terapi', 'komunitas-toska', 'Kegiatan Sehari-hari', 'Asesmen fungsi, program terapi, dan kemandirian klien.', {
    person: person('Yuliana Theresia, S.Tr.Kes.', 'Okupasi terapis', { univ: 'Poltekkes Kemenkes Surakarta', year: 'Lulus 2025', loc: 'Surakarta', status: 'Terbuka untuk rumah sakit, klinik tumbuh kembang, atau sekolah inklusif' },
      'Saya membantu orang kembali melakukan hal yang penting baginya: mengancingkan baju, memegang sendok, menulis namanya sendiri. Terapi saya selalu berangkat dari kegiatan nyata klien di rumah, bukan latihan yang terpisah dari hidupnya.'),
    highlights: hl(['32', 'klien selama praktik'], ['COPM +3,1', 'rerata kenaikan skor kinerja'], ['3', 'setting praktik'], ['12', 'alat bantu sederhana dibuat']),
    sections: [
      S.exp('Praktik klinik', [
        exp('2024', 'Klinik tumbuh kembang anak', 'Rumah sakit umum daerah', ['Terapi integrasi sensori dan motorik halus untuk anak usia 3–8 tahun.']),
        exp('2024', 'Rehabilitasi pascastroke', 'Unit rehabilitasi medik', ['Latihan aktivitas kehidupan sehari-hari dan modifikasi peralatan makan.']),
        exp('2023', 'Kesehatan jiwa', 'Rumah sakit jiwa', ['Kelompok kegiatan prevokasional: menjahit, berkebun, dan memasak.']),
      ]),
      S.proj('Kasus (disamarkan)', [
        proj('Kemandirian makan pada klien pascastroke', '2024', 'Terapis praktikan', 'Klien 58 tahun dengan hemiparese kanan. Sendok dengan gagang busa, alas antiselip, dan latihan bertahap 3 kali seminggu.', 'Klien makan mandiri dalam 6 minggu; skor kinerja COPM naik dari 3 ke 7.'),
      ]),
      S.cred('Pelatihan', [cred('Integrasi sensori dasar', 'Ikatan okupasi terapis', 2024)]),
    ],
  }),

  T('terapi-wicara', K, 'Terapi Wicara', 'komunitas-ungu', 'Kata Pertama', 'Asesmen bahasa dan bicara, program terapi, dan kerja sama keluarga.', {
    person: person('Annisa Nurul Fitri, S.Tr.Kes.', 'Terapis wicara', { univ: 'Poltekkes Kemenkes Surakarta', year: 'Lulus 2025', loc: 'Sukoharjo', status: 'Terbuka untuk klinik tumbuh kembang atau rumah sakit' },
      'Saya bekerja dengan anak yang terlambat bicara dan orang dewasa yang kehilangan kata setelah stroke. Kemajuan paling cepat selalu terjadi ketika orang tua dan keluarga ikut berlatih di rumah.'),
    highlights: hl(['27', 'klien ditangani'], ['14', 'keluarga dilatih'], ['4', 'gangguan ditangani'], ['1', 'buku latihan bergambar']),
    sections: [
      S.table('Klien praktik berdasarkan gangguan', ['Gangguan', 'Jumlah', 'Usia'], [
        ['Keterlambatan bahasa', '13', '2–5 tahun'],
        ['Gangguan artikulasi', '7', '4–9 tahun'],
        ['Afasia pascastroke', '5', '45–70 tahun'],
        ['Gangguan menelan (disfagia)', '2', 'Dewasa'],
      ]),
      S.proj('Program pilihan', [
        proj('Kelas orang tua "Ngobrol Sambil Main"', '2024', 'Fasilitator', 'Lima sesi untuk orang tua tentang cara menambah kosakata anak lewat kegiatan sehari-hari.', '14 keluarga mengisi catatan harian; rerata kosakata anak bertambah 38 kata dalam 2 bulan.'),
        proj('Buku latihan bergambar bahasa Jawa–Indonesia', '2024', 'Penyusun', 'Kartu gambar dua bahasa untuk anak yang di rumah berbahasa Jawa.', 'Dipakai di poli tumbuh kembang tempat praktik.'),
      ]),
      S.cred('Sertifikasi', [cred('Uji kompetensi terapis wicara', 'Kemenkes RI', 2025)]),
    ],
  }),

  T('ortotik-prostetik', K, 'Ortotik Prostetik', 'blueprint-merah', 'Alat Gerak', 'Pembuatan ortosis dan prostesis dengan pengukuran yang teliti.', {
    person: person('Bayu Firmansyah, S.Tr.Kes.', 'Ortotis prostetis', { univ: 'Poltekkes Kemenkes Surakarta', year: 'Lulus 2025', loc: 'Surakarta', status: 'Terbuka untuk bengkel ortotik prostetik atau rumah sakit' },
      'Saya membuat kaki palsu dan alat penyangga yang harus pas di milimeter pertama. Pekerjaan ini dimulai dari cetakan gips, berlanjut di bengkel, dan baru selesai ketika klien bisa berjalan nyaman di gang rumahnya.'),
    highlights: hl(['14', 'prostesis bawah lutut'], ['22', 'ortosis kaki dan tangan'], ['−40%', 'biaya soket dengan bahan lokal'], ['3', 'kali fitting rata-rata']),
    sections: [
      S.proj('Pekerjaan', [
        proj('Prostesis bawah lutut untuk petani', '2024', 'Pembuat', 'Soket PTB dari laminasi resin dengan kaki SACH, disesuaikan untuk berjalan di sawah dan pematang.', 'Klien kembali bekerja setelah 8 minggu; tidak ada luka tekan pada kontrol bulan ketiga.', { specs: [['Jenis', 'Transtibial, soket PTB'], ['Bahan', 'Laminasi resin, kaki SACH'], ['Fitting', '3 kali']] }),
        proj('AFO untuk anak cerebral palsy', '2023', 'Pembuat', 'Ankle foot orthosis polipropilena dengan engsel untuk anak usia 6 tahun.', 'Pola jalan membaik; orang tua dilatih cara memasang dan merawat.'),
      ]),
      S.skills('Keahlian', { Klinik: ['Pengukuran dan cetak gips', 'Analisis gait', 'Fitting'], Bengkel: ['Laminasi resin', 'Thermoforming', 'Penyetelan alignment'] }),
    ],
  }),

  T('kesehatan-lingkungan', K, 'Kesehatan Lingkungan / Sanitasi', 'lapangan-sungai', 'Air Bersih', 'Inspeksi sanitasi, kualitas air, dan pengendalian vektor.', {
    person: person('Muhammad Arif Budiman, S.Tr.Kes.', 'Sanitarian', { univ: 'Poltekkes Kemenkes Banjarmasin', year: 'Lulus 2025', loc: 'Banjarmasin', status: 'Terbuka untuk puskesmas, dinas kesehatan, atau industri' },
      'Di kota yang hidup di atas sungai, sanitasi adalah urusan sehari-hari. Saya terbiasa menguji sumur warga, menginspeksi depot air minum, dan menghitung jentik dari rumah ke rumah.'),
    highlights: hl(['146', 'rumah disurvei jentik'], ['ABJ 82% → 94%', 'angka bebas jentik'], ['38', 'depot air minum diinspeksi'], ['STBM', 'pendamping desa']),
    sections: [
      S.proj('Kegiatan', [
        proj('Pemantauan jentik dan PSN di kelurahan rawan DBD', '2024', 'PKL & skripsi', 'Survei 146 rumah dengan metode single larva, pembentukan jumantik rumah, dan evaluasi 3 bulan.', 'Angka bebas jentik naik dari 82% menjadi 94%.'),
        proj('Inspeksi sanitasi depot air minum', '2023', 'Petugas lapangan magang', 'Formulir inspeksi dan pengambilan sampel bakteriologis di 38 depot.', '6 depot diberi pembinaan; seluruhnya memenuhi syarat pada pemeriksaan ulang.'),
      ]),
      S.table('Hasil uji air sumur (contoh)', ['Parameter', 'Hasil', 'Syarat'], [
        ['E. coli', '0/100 ml', '0/100 ml'],
        ['Kekeruhan', '3 NTU', '< 3 NTU'],
        ['pH', '6,4', '6,5–8,5'],
      ]),
      S.cred('Sertifikasi', [cred('Uji kompetensi sanitarian', 'Kemenkes RI', 2025)]),
    ],
  }),

  T('promosi-kesehatan', K, 'Promosi Kesehatan', 'studio-kuning', 'Pesan Sehat', 'Kampanye perubahan perilaku, media edukasi, dan evaluasi.', {
    person: person('Dewi Anggraini, S.Tr.Kes.', 'Promotor kesehatan', { univ: 'Poltekkes Kemenkes Semarang', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk dinas kesehatan, rumah sakit, atau NGO' },
      'Saya merancang pesan kesehatan yang dipahami ibu-ibu di posyandu dan remaja di grup WhatsApp kelas. Setiap media saya uji dulu ke sasaran sebelum dicetak.'),
    sections: [
      S.works('Kampanye & media', [
        { title: 'Ayo Minum TTD', year: 2024, medium: 'Kampanye tablet tambah darah remaja putri, 4 SMA', place: 'PKL puskesmas', note: 'Kepatuhan minum mingguan naik dari 34% ke 71% dalam 12 minggu.', role: 'Perancang & fasilitator' },
        { title: 'Kalender MPASI lokal', year: 2024, medium: 'Kalender dinding 12 bulan', place: 'Posyandu kelurahan', note: 'Resep dari bahan pasar sekitar; diuji ke 20 ibu sebelum dicetak.', role: 'Penyusun' },
        { title: 'Video cuci tangan berbahasa Jawa', year: 2023, medium: 'Video 60 detik', place: 'Sekolah dasar', role: 'Penulis naskah' },
      ]),
      S.skills('Keahlian', { Perencanaan: ['PRECEDE-PROCEED', 'Uji coba media', 'Evaluasi program'], Produksi: ['Canva', 'CapCut', 'Penulisan pesan'] }),
    ],
  }),

  T('keperawatan-anestesi', K, 'Keperawatan Anestesiologi', 'klinis-biru', 'Ruang Operasi', 'Asuhan kepenataan anestesi pra, intra, dan pascaanestesi.', {
    person: person('Rendi Kurniawan, S.Tr.Kes.', 'Penata anestesi', { univ: 'Poltekkes Kemenkes Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk penata anestesi rumah sakit' },
      'Saya bekerja di samping dokter anestesi: menyiapkan mesin, memantau tanda vital selama operasi, dan menjaga pasien sampai sadar penuh di ruang pemulihan. Teliti dalam checklist adalah kebiasaan yang tidak saya tawar.'),
    highlights: hl(['214', 'kasus anestesi didampingi'], ['3', 'teknik anestesi'], ['0', 'insiden checklist terlewat'], ['BTCLS', 'sertifikat']),
    sections: [
      S.table('Kasus selama praktik', ['Teknik', 'Jumlah', 'Peran'], [
        ['Anestesi umum (intubasi)', '96', 'Persiapan, monitoring, asisten intubasi'],
        ['Anestesi spinal', '88', 'Persiapan dan monitoring'],
        ['Sedasi', '30', 'Monitoring'],
      ], { note: 'Seluruh tindakan di bawah supervisi dokter spesialis anestesi.' }),
      S.exp('Praktik', [exp('2024', 'Praktik klinik', 'Kamar operasi RS pendidikan', ['Pemeriksaan mesin anestesi tiap pagi dan pengisian sign-in serta time-out.', 'Pemantauan skor Aldrete di ruang pemulihan.'])]),
      S.cred('Sertifikasi', [cred('BTCLS', 'Lembaga pelatihan kegawatdaruratan', 2024), cred('Uji kompetensi penata anestesi', 'Kemenkes RI', 2025)]),
    ],
  }),

  T('refraksi-optisi', K, 'Refraksi Optisi', 'swiss-biru', 'Lensa', 'Pemeriksaan refraksi, pembuatan kacamata, dan skrining penglihatan.', {
    person: person('Stevani Wulandari, A.Md.RO.', 'Refraksionis optisien', { univ: 'Akademi refraksi optisi, Jakarta', year: 'Lulus 2025', loc: 'Bekasi', status: 'Terbuka untuk optik atau klinik mata' },
      'Saya memeriksa tajam penglihatan, menentukan ukuran lensa, dan memastikan kacamata dipasang dengan jarak pupil yang tepat. Di akhir pekan saya ikut skrining mata gratis untuk anak sekolah.'),
    highlights: hl(['420', 'pemeriksaan refraksi'], ['680', 'siswa diskrining'], ['112', 'kacamata dirakit'], ['9%', 'siswa dirujuk']),
    sections: [
      S.exp('Pengalaman', [
        exp('2024', 'Praktik kerja', 'Optik dan klinik mata, Bekasi', ['Refraksi subjektif dan objektif, edging lensa, dan penyetelan frame.']),
        exp('2023–2024', 'Relawan skrining', 'Program skrining mata sekolah', ['Pemeriksaan visus 680 siswa; rujukan ke dokter mata untuk 61 siswa.']),
      ]),
      S.skills('Keahlian', { Pemeriksaan: ['Retinoskopi', 'Refraksi subjektif', 'Pengukuran PD'], Optik: ['Edging lensa', 'Penyetelan frame', 'Lensa progresif'] }),
      S.cred('Sertifikasi', [cred('Uji kompetensi refraksionis optisien', 'Kemenkes RI', 2025)]),
    ],
  }),

  T('administrasi-rumah-sakit', K, 'Administrasi Rumah Sakit', 'metrik-teal', 'Pelayanan', 'Mutu layanan, alur pasien, dan indikator kinerja rumah sakit.', {
    person: person('Fadhil Rahmatullah, S.A.R.S.', 'Staf manajemen rumah sakit', { univ: 'Universitas Muhammadiyah Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk staf mutu, pelayanan, atau keuangan RS' },
      'Saya melihat rumah sakit dari sisi alur: berapa lama pasien menunggu di pendaftaran, di poli, dan di farmasi. Proyek magang saya memangkas waktu tunggu rawat jalan tanpa menambah petugas.'),
    highlights: hl(['−34 menit', 'waktu tunggu rawat jalan'], ['78%', 'BOR bulan magang'], ['412', 'responden survei kepuasan'], ['3', 'indikator mutu dipantau']),
    sections: [
      S.proj('Proyek', [
        proj('Perbaikan alur pasien poli penyakit dalam', '2024', 'Magang manajemen', 'Time-motion study 120 pasien, pemetaan alur, dan uji jadwal datang bertahap per jam.', 'Waktu tunggu rerata turun dari 112 menjadi 78 menit.', { specs: [['Metode', 'Lean, value stream mapping'], ['Data', '120 pasien, 2 minggu']] }),
      ]),
      S.table('Indikator pelayanan (bulan magang)', ['Indikator', 'Nilai', 'Standar'], [
        ['BOR', '78%', '60–85%'],
        ['ALOS', '4,2 hari', '6–9 hari'],
        ['Kepuasan pasien', '84%', '≥ 76%'],
      ]),
      S.exp('Magang', [exp('Jan–Jun 2024', 'Staf magang bagian mutu', 'Rumah sakit swasta tipe B', ['Rekap indikator mutu nasional bulanan dan survei kepuasan pasien.'])]),
    ],
  }),

  T('epidemiologi', K, 'Epidemiologi / Biostatistik Kesehatan', 'terminal-biru', 'Kurva Epidemi', 'Surveilans, investigasi wabah, dan analisis data kesehatan.', {
    person: person('Nadya Ramadhani, S.K.M.', 'Epidemiolog muda', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk surveilans dinas kesehatan atau riset' },
      'Saya membaca data surveilans mingguan untuk mencari sinyal lebih awal. Pengalaman paling berkesan adalah ikut investigasi keracunan makanan di sebuah acara hajatan, dari wawancara sampai menghitung attack rate.'),
    highlights: hl(['1', 'investigasi KLB'], ['AR 38%', 'attack rate KLB'], ['52', 'minggu data dianalisis'], ['R & Epi Info', 'alat']),
    sections: [
      S.proj('Pekerjaan', [
        proj('Investigasi KLB keracunan pangan', '2024', 'Anggota tim (PKL)', 'Wawancara 146 tamu, kurva epidemi, dan studi kohort retrospektif untuk menu yang dicurigai.', 'Hidangan berbahan santan paling berisiko (RR 4,2); rekomendasi penyimpanan makanan matang.', { tags: ['Epi Info', 'Kohort retrospektif'] }),
        proj('Deteksi dini lonjakan DBD dengan data mingguan', '2024', 'Skripsi', 'Ambang epidemi berbasis median 5 tahun untuk 12 kecamatan.', 'Sinyal muncul rata-rata 2 minggu sebelum puncak kasus.', { tags: ['R', 'Surveilans'] }),
      ]),
      S.table('Analisis menu (KLB)', ['Menu', 'AR makan', 'AR tidak makan', 'RR'], [
        ['Sayur bersantan', '61%', '14%', '4,2'],
        ['Ayam goreng', '41%', '33%', '1,2'],
        ['Puding', '37%', '39%', '0,9'],
      ]),
    ],
  }),
];
