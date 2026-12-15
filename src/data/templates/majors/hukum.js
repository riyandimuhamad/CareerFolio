import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'hukum';

export default [
  T('ilmu-hukum', K, 'Ilmu Hukum', 'editorial-navy', 'Pledoi', 'Pengalaman perkara, karya tulis hukum, dan peradilan semu.', {
    person: person('Muhammad Iqbal Hasibuan, S.H.', 'Sarjana hukum, minat litigasi perdata dan bisnis', { univ: 'Universitas Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk associate atau calon advokat' },
      'Saya belajar hukum di ruang sidang semu dan di meja lembaga bantuan hukum. Saya terbiasa membaca berkas tebal, menyusun kronologi, dan menulis memo hukum yang langsung menjawab pertanyaan klien.'),
    highlights: hl(['Juara 1', 'peradilan semu perdata nasional'], ['18', 'klien bantuan hukum didampingi'], ['PKPA', 'telah diikuti'], ['3,64', 'IPK']),
    sections: [
      S.exp('Pengalaman', [
        exp('Feb–Jul 2024', 'Paralegal magang', 'Lembaga bantuan hukum kampus', ['Mendampingi 18 klien dalam konsultasi sengketa tanah, ketenagakerjaan, dan KDRT.', 'Menyusun draf gugatan wanprestasi dan 6 surat somasi.']),
        exp('Jul–Agu 2023', 'Magang', 'Kantor hukum korporasi, Jakarta', ['Uji tuntas hukum atas 40 dokumen perizinan untuk transaksi akuisisi.', 'Ringkasan putusan Mahkamah Agung terkait kepailitan.']),
      ]),
      S.proj('Peradilan semu & karya tulis', [
        proj('Kompetisi peradilan semu perdata', '2024', 'Kuasa hukum penggugat', 'Perkara perbuatan melawan hukum pencemaran sungai oleh pabrik. Tim menyusun gugatan, replik, alat bukti, dan kesimpulan.', 'Juara 1 dan berkas gugatan terbaik.'),
        proj('Perlindungan konsumen pinjaman daring ilegal', '2024', 'Skripsi', 'Kajian normatif dan 12 putusan pengadilan terkait penagihan yang melanggar hukum.', 'Rekomendasi mekanisme ganti rugi kolektif.'),
      ]),
      S.pub('Tulisan', [pub('Hasibuan MI. Gugatan perwakilan kelompok dalam sengketa lingkungan: catatan atas praktik peradilan.', 'Jurnal mahasiswa fakultas hukum', 2024)]),
      S.cred('Pelatihan', [cred('Pendidikan Khusus Profesi Advokat (PKPA)', 'Organisasi advokat', 2025), cred('Legal drafting kontrak bisnis', 'Pelatihan hukum', 2024)]),
    ],
  }),

  T('hubungan-internasional', K, 'Hubungan Internasional', 'editorial-krem', 'Diplomasi', 'Analisis kebijakan luar negeri, simulasi sidang, dan tulisan.', {
    person: person('Anindya Putri Maharani, S.Hub.Int.', 'Analis hubungan internasional', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk lembaga riset, NGO, atau kementerian' },
      'Saya menulis tentang kerja sama maritim Asia Tenggara dan mengikuti simulasi sidang sejak tahun pertama. Saya suka mengubah perkembangan diplomasi yang rumit menjadi ringkasan kebijakan dua halaman.'),
    highlights: hl(['Best Delegate', 'simulasi sidang regional'], ['6', 'policy brief ditulis'], ['TOEFL 610', 'bahasa Inggris'], ['Mandarin', 'HSK 3']),
    sections: [
      S.pub('Tulisan & riset', [
        pub('Maharani AP. Diplomasi perikanan Indonesia di Laut Natuna Utara: antara kedaulatan dan kerja sama.', 'Skripsi', 2025),
        pub('Maharani AP. Ringkasan kebijakan: mekanisme penanganan nelayan lintas batas di ASEAN.', 'Pusat studi kawasan (magang)', 2024),
        pub('Maharani AP. Apa arti netralitas bagi diplomasi kawasan hari ini?', 'Kolom opini media daring', 2024),
      ]),
      S.exp('Pengalaman', [
        exp('Jan–Jun 2024', 'Asisten peneliti magang', 'Pusat studi Asia Tenggara', ['Menyusun basis data 140 insiden maritim 2014–2023.', 'Menulis 6 ringkasan kebijakan.']),
        exp('2022–2024', 'Delegasi & sekretariat', 'Klub simulasi sidang kampus', ['Mewakili kampus di 4 konferensi; memimpin pelatihan bagi 30 anggota baru.']),
      ]),
      S.skills('Kemampuan', { Bahasa: ['Indonesia', 'Inggris (C1)', 'Mandarin (HSK 3)'], Analisis: ['Analisis kebijakan', 'Riset dokumen', 'NVivo'] }),
    ],
  }),

  T('ilmu-politik', K, 'Ilmu Politik', 'swiss-merah', 'Suara', 'Riset politik, survei, dan pengalaman pemantauan pemilu.', {
    person: person('Teguh Santoso, S.IP.', 'Analis politik dan kebijakan', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk lembaga survei atau riset kebijakan' },
      'Saya meneliti cara pemilih muda di kota menengah menentukan pilihan. Pengalaman saya mencakup survei lapangan, wawancara mendalam dengan pengurus partai, dan pemantauan pemilu.'),
    highlights: hl(['820', 'responden survei pemilih muda'], ['24', 'wawancara mendalam'], ['46', 'TPS dipantau'], ['2', 'publikasi']),
    sections: [
      S.proj('Riset', [
        proj('Perilaku memilih mahasiswa pada pemilu 2024', '2024', 'Skripsi', 'Survei 820 responden dengan sampling bertingkat di 4 kampus, dilengkapi wawancara mendalam.', 'Konten video pendek menjadi sumber informasi utama bagi 57% responden; kedekatan isu lokal lebih menentukan dari identitas partai.', { specs: [['Margin of error', '±3,4%'], ['Alat', 'SPSS, NVivo']] }),
      ]),
      S.exp('Pengalaman', [
        exp('Feb 2024', 'Koordinator relawan pemantau', 'Jaringan pemantau pemilu independen', ['Mengoordinasikan 46 relawan TPS dan pelaporan kejadian secara langsung.']),
        exp('2023', 'Enumerator', 'Lembaga survei nasional', ['Wawancara tatap muka 60 responden dengan protokol acak.']),
      ]),
      S.pub('Publikasi', [pub('Santoso T. Pemilih pemula dan politik konten: studi kota menengah di Jawa Tengah.', 'Jurnal Ilmu Politik mahasiswa', 2025)]),
    ],
  }),

  T('administrasi-publik', K, 'Administrasi Publik / Negara', 'metrik-baja', 'Layanan Publik', 'Analisis kebijakan, inovasi layanan, dan evaluasi program pemerintah.', {
    person: person('Siti Aisyah Nurjanah, S.A.P.', 'Analis kebijakan publik', { univ: 'Universitas Padjadjaran', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk CPNS analis kebijakan atau konsultan sektor publik' },
      'Saya tertarik pada pelayanan publik yang terasa di meja loket. Magang di mal pelayanan publik membuat saya memetakan antrean, mengukur kepuasan, dan mengusulkan perbaikan yang murah.'),
    highlights: hl(['−42%', 'waktu tunggu layanan KTP'], ['600', 'responden IKM'], ['82,4', 'indeks kepuasan'], ['3', 'rekomendasi diadopsi']),
    sections: [
      S.proj('Proyek', [
        proj('Evaluasi layanan administrasi kependudukan', '2024', 'Magang & skripsi', 'Pengukuran waktu layanan, survei kepuasan masyarakat (IKM) 600 responden, dan wawancara petugas.', 'Sistem antrean dengan nomor via WhatsApp mengurangi waktu tunggu 42%.', { specs: [['Acuan', 'Permenpan RB 14/2017'], ['Metode', 'Survei & time-motion']] }),
      ]),
      S.table('Hasil IKM per unsur', ['Unsur', 'Nilai', 'Mutu'], [
        ['Persyaratan', '3,41', 'B'],
        ['Waktu pelayanan', '2,98', 'C'],
        ['Perilaku petugas', '3,52', 'B'],
        ['Sarana prasarana', '3,20', 'B'],
      ]),
      S.exp('Organisasi', [exp('2023–2024', 'Kepala divisi kajian', 'Himpunan mahasiswa administrasi publik', ['Menyusun 4 kajian kebijakan daerah dan forum diskusi dengan DPRD.'])]),
    ],
  }),

  T('sosiologi', K, 'Sosiologi', 'lapangan-tanah', 'Catatan Lapangan', 'Etnografi, riset sosial, dan pemberdayaan masyarakat.', {
    person: person('Dinda Ayu Kirana, S.Sos.', 'Peneliti sosial', { univ: 'Universitas Airlangga', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk riset sosial atau program masyarakat' },
      'Saya tinggal tiga bulan di kampung nelayan untuk skripsi dan belajar mendengar lebih dari bertanya. Pengalaman saya di etnografi, survei sosial, dan penulisan laporan yang tetap hidup.'),
    highlights: hl(['3 bulan', 'tinggal di lokasi riset'], ['32', 'informan diwawancarai'], ['2', 'proyek riset lembaga'], ['NVivo', 'analisis kualitatif']),
    sections: [
      S.proj('Riset', [
        proj('Kerja perempuan pengolah ikan di Kenjeran', '2024', 'Skripsi', 'Observasi partisipatif dan wawancara 32 perempuan pengasap dan penjemur ikan.', 'Menggambarkan jaringan utang-piutang sebagai pengaman sosial dan dampaknya pada pendapatan.'),
        proj('Evaluasi program bantuan sosial bersyarat', '2023', 'Enumerator & penulis', 'Survei 300 keluarga penerima dan FGD dengan pendamping.', 'Temuan hambatan akses layanan kesehatan dipakai dalam laporan lembaga.'),
      ]),
      S.text('Dari catatan lapangan', ['"Ikan asap dibayar setelah laku, tapi kayu bakar harus dibayar pagi ini." Kalimat seorang ibu ini menjadi pintu masuk analisis saya tentang siapa yang menanggung risiko dalam rantai kecil penjualan ikan.']),
      S.skills('Keahlian', { Metode: ['Etnografi', 'Wawancara mendalam', 'FGD', 'Survei'], Alat: ['NVivo', 'SPSS', 'KoboToolbox'] }),
    ],
  }),

  T('antropologi', K, 'Antropologi', 'editorial-hijau', 'Etnografi', 'Riset etnografi yang ditulis hormat dan dengan persetujuan komunitas.', {
    person: person('Yosefina Tefa, S.Ant.', 'Antropolog muda', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk riset sosial budaya dan program berbasis komunitas' },
      'Saya meneliti pengetahuan pangan lokal di Timor bersama keluarga petani yang menjadi guru saya. Seluruh catatan dan foto dalam penelitian saya dibagikan dengan izin dan dikembalikan kepada komunitas.'),
    highlights: hl(['5 bulan', 'kerja lapangan'], ['14', 'keluarga mitra riset'], ['1', 'buku saku untuk komunitas'], ['Bahasa Dawan', 'dasar']),
    sections: [
      S.proj('Penelitian', [
        proj('Pangan lokal dan musim lapar di Timor Tengah Selatan', '2024', 'Skripsi', 'Etnografi tentang pengelolaan jagung, ubi hutan, dan lumbung keluarga menghadapi musim kemarau panjang.', 'Buku saku resep dan kalender pangan dikembalikan kepada kelompok perempuan desa.'),
      ]),
      S.text('Etika penelitian', ['Penelitian dilakukan dengan persetujuan tokoh adat dan setiap keluarga. Nama informan disamarkan, dan bagian yang menyangkut ritual tidak saya publikasikan tanpa izin.']),
      S.exp('Pengalaman', [exp('2023', 'Asisten peneliti', 'Pusat studi kebudayaan', ['Transkripsi dan pengodean 60 wawancara sejarah lisan.'])]),
      S.skills('Keahlian', { Metode: ['Observasi partisipatif', 'Sejarah lisan', 'Fotografi etnografi'], Bahasa: ['Indonesia', 'Inggris', 'Dawan (dasar)'] }),
    ],
  }),

  T('ilmu-komunikasi', K, 'Ilmu Komunikasi', 'studio-biru', 'Kampanye', 'Kampanye, konten, dan hasil komunikasi yang terukur.', {
    person: person('Kezia Amanda Siahaan, S.I.Kom.', 'Komunikator & content strategist', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk PR atau content strategist' },
      'Saya merancang pesan untuk orang yang sedang sibuk menggulir layar. Kampanye terbaik saya mengajak mahasiswa memeriksa kesehatan mental tanpa merasa dihakimi, dan angka pendaftarnya membuat layanan konseling kampus kewalahan.'),
    highlights: hl(['3,1 jt', 'tayangan kampanye'], ['+240%', 'pendaftar konseling'], ['12', 'rilis pers'], ['4', 'klien magang']),
    sections: [
      S.works('Karya kampanye', [
        { title: 'Kampanye #CeritaDulu', year: 2024, medium: 'Video pendek, poster, siniar', place: 'Layanan konseling kampus', note: 'Pendaftar konseling naik 240% dalam dua bulan.', role: 'Strategi & penulis naskah' },
        { title: 'Peluncuran produk kopi lokal', year: 2024, medium: 'Rilis pers, media relations', place: 'Magang agensi PR', note: 'Diliput 18 media daring dalam seminggu.', role: 'Account executive magang' },
        { title: 'Panduan komunikasi krisis UKM', year: 2023, medium: 'Buku saku digital', place: 'Pengabdian masyarakat', note: 'Dipakai 40 pelaku UMKM.', role: 'Penulis' },
      ]),
      S.exp('Pengalaman', [exp('Jan–Jun 2024', 'PR intern', 'Agensi kehumasan, Jakarta', ['Monitoring media harian, menulis 12 rilis pers, menyiapkan konferensi pers.'])]),
      S.skills('Keahlian', { Strategi: ['Riset audiens', 'Media relations', 'Komunikasi krisis'], Produksi: ['Penulisan naskah', 'CapCut', 'Canva'] }),
    ],
  }),

  T('jurnalistik', K, 'Jurnalistik', 'editorial-tinta', 'Liputan', 'Kliping liputan, investigasi, dan karya jurnalistik.', {
    person: person('Bima Aditya Saputra, S.I.Kom.', 'Jurnalis', { univ: 'Universitas Padjadjaran', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk reporter atau editor' },
      'Saya menulis berita yang dimulai dari dokumen dan selesai di lapangan. Liputan terpanjang saya menelusuri kontrak pengelolaan sampah kota selama empat bulan bersama pers mahasiswa.'),
    highlights: hl(['86', 'berita terbit'], ['1', 'liputan investigasi'], ['Penghargaan', 'jurnalisme mahasiswa'], ['UKW', 'pelatihan']),
    sections: [
      S.works('Kliping pilihan', [
        { title: 'Ke mana sampah kota berakhir?', year: 2024, medium: 'Liputan investigasi, 4 bagian', place: 'Pers mahasiswa', note: 'Menelusuri dokumen kontrak dan mewawancarai 23 narasumber. Penghargaan jurnalisme mahasiswa tingkat nasional.' },
        { title: 'Upah buruh harian di pasar induk', year: 2024, medium: 'Feature', place: 'Media daring lokal (magang)', note: 'Dibaca 120 ribu kali.' },
        { title: 'Banjir yang selalu datang di bulan Maret', year: 2023, medium: 'Data journalism', place: 'Pers mahasiswa', note: 'Visualisasi data curah hujan 10 tahun.' },
      ]),
      S.exp('Pengalaman', [
        exp('Jan–Jun 2024', 'Reporter magang', 'Media daring, Bandung', ['86 berita terbit di desk kota dan ekonomi; liputan sidang dan rapat DPRD.']),
        exp('2022–2024', 'Pemimpin redaksi', 'Pers mahasiswa fakultas', ['Memimpin 18 anggota redaksi dan menerbitkan majalah dua kali setahun.']),
      ]),
      S.cred('Pelatihan', [cred('Jurnalisme data', 'Aliansi jurnalis', 2024), cred('Etika peliputan kelompok rentan', 'Lembaga pers', 2023)]),
    ],
  }),

  T('psikologi', K, 'Psikologi', 'komunitas-biru', 'Ruang Aman', 'Asesmen, intervensi, dan riset psikologi secara etis.', {
    person: person('Hana Safira, S.Psi.', 'Sarjana psikologi, minat psikologi industri dan organisasi', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk HR atau asesor rekrutmen' },
      'Saya tertarik pada bagaimana orang bekerja dengan baik dan bertahan di pekerjaannya. Selama magang saya membantu proses asesmen calon karyawan dan menyusun program onboarding yang lebih manusiawi.'),
    highlights: hl(['320', 'peserta asesmen dibantu'], ['−18%', 'resign 3 bulan pertama'], ['2', 'alat ukur diadaptasi'], ['α 0,89', 'reliabilitas skala skripsi']),
    sections: [
      S.exp('Pengalaman', [
        exp('Jan–Jun 2024', 'Magang HR & asesmen', 'Perusahaan ritel nasional, Yogyakarta', ['Administrasi tes psikologi dan skoring di bawah supervisi psikolog.', 'Menyusun wawancara berbasis kompetensi untuk posisi kepala toko.']),
        exp('2023', 'Fasilitator', 'Program dukungan sebaya kampus', ['Memfasilitasi 14 sesi kelompok dukungan untuk mahasiswa baru.']),
      ]),
      S.proj('Riset', [
        proj('Dukungan atasan dan keterikatan kerja karyawan Gen Z', '2024', 'Skripsi', 'Survei 214 karyawan ritel dengan analisis regresi dan mediasi.', 'Dukungan atasan memprediksi keterikatan kerja (β = 0,46), dimediasi rasa bermakna.', { specs: [['Alat ukur', 'Adaptasi UWES-9'], ['Analisis', 'JASP, PROCESS']] }),
      ]),
      S.text('Catatan etika', ['Semua administrasi alat tes dilakukan di bawah supervisi psikolog. Saya tidak melakukan diagnosis klinis dan menjaga kerahasiaan data peserta.']),
    ],
  }),

  T('kesejahteraan-sosial', K, 'Kesejahteraan Sosial / Pekerjaan Sosial', 'komunitas-jingga', 'Pendampingan', 'Pendampingan kasus, program komunitas, dan advokasi.', {
    person: person('Fransiskus Xaverius Laka, S.Sos.', 'Pekerja sosial', { univ: 'Politeknik Kesejahteraan Sosial Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk pendamping sosial atau NGO' },
      'Saya mendampingi keluarga yang anaknya putus sekolah, dari asesmen rumah sampai rapat dengan sekolah dan kelurahan. Saya percaya pendampingan yang baik membuat keluarga tidak lagi butuh pendamping.'),
    highlights: hl(['21', 'keluarga didampingi'], ['14', 'anak kembali bersekolah'], ['3', 'lembaga mitra'], ['Sertifikat', 'pekerja sosial']),
    sections: [
      S.exp('Praktikum', [
        exp('2024', 'Praktikum komunitas', 'Kelurahan padat penduduk, Bandung', ['Asesmen kebutuhan, pemetaan sumber daya, dan pembentukan forum orang tua.']),
        exp('2023', 'Praktikum lembaga', 'Panti sosial anak', ['Manajemen kasus 8 anak, penyusunan rencana intervensi bersama psikolog.']),
      ]),
      S.proj('Kasus (disamarkan)', [
        proj('Anak putus sekolah karena biaya transportasi', '2024', 'Pendamping', 'Asesmen keluarga, menghubungkan dengan bantuan pendidikan dan program angkutan sekolah desa.', 'Anak kembali bersekolah; kehadiran 94% pada semester berikutnya.'),
      ]),
      S.cred('Sertifikasi', [cred('Sertifikasi pekerja sosial', 'Lembaga sertifikasi pekerjaan sosial', 2025), cred('Perlindungan anak dasar', 'Lembaga perlindungan anak', 2024)]),
    ],
  }),

  T('kriminologi', K, 'Kriminologi', 'metrik-anggur', 'Pola', 'Analisis kejahatan, kebijakan, dan riset korban.', {
    person: person('Rania Salsabila, S.Krim.', 'Analis kriminologi', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk analis risiko, fraud, atau riset kebijakan' },
      'Saya mempelajari pola kejahatan untuk mencegahnya, bukan hanya menjelaskannya. Skripsi saya memetakan modus penipuan daring yang menyasar lansia dan menyusun materi pencegahan yang mudah dipahami.'),
    highlights: hl(['412', 'laporan kasus dianalisis'], ['7', 'modus penipuan dipetakan'], ['3', 'sesi edukasi lansia'], ['ACFE', 'pelatihan dasar anti-fraud']),
    sections: [
      S.proj('Riset', [
        proj('Viktimisasi lansia dalam penipuan daring', '2024', 'Skripsi', 'Analisis 412 laporan publik dan wawancara 15 korban dengan pendekatan routine activity theory.', 'Modus "keluarga dalam keadaan darurat" paling banyak; pencegahan paling efektif lewat verifikasi panggilan ulang.'),
      ]),
      S.table('Modus terbanyak', ['Modus', 'Jumlah laporan', 'Kerugian median'], [
        ['Keluarga darurat', '128', 'Rp4,5 jt'],
        ['Hadiah palsu', '96', 'Rp1,2 jt'],
        ['Petugas bank palsu', '81', 'Rp7,8 jt'],
      ]),
      S.exp('Magang', [exp('Jul–Des 2024', 'Fraud analyst intern', 'Perusahaan teknologi finansial', ['Investigasi 60 transaksi mencurigakan dan menyusun pola aturan deteksi.'])]),
    ],
  }),

  T('geografi', K, 'Geografi', 'lapangan-laut', 'Peta Rupa Bumi', 'Analisis spasial, kerja lapangan, dan peta tematik.', {
    person: person('Ilham Maulana Yusuf, S.Si.', 'Geograf dan analis SIG', { univ: 'Universitas Negeri Malang', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk GIS analyst atau perencana kebencanaan' },
      'Saya memadukan kerja lapangan dan citra satelit untuk menjawab pertanyaan "di mana" dan "mengapa di sana". Skripsi saya memetakan risiko banjir bandang di daerah aliran sungai lereng gunung.'),
    highlights: hl(['86%', 'akurasi klasifikasi tutupan lahan'], ['112', 'titik cek lapangan'], ['6', 'peta tematik'], ['QGIS', 'alat utama']),
    sections: [
      S.proj('Proyek', [
        proj('Risiko banjir bandang DAS lereng Arjuno', '2024', 'Skripsi', 'Klasifikasi tutupan lahan Sentinel-2, analisis morfometri DAS, dan wawancara warga tentang kejadian 2021.', 'Peta risiko dengan 3 dusun kategori tinggi diserahkan ke BPBD kabupaten.', { specs: [['Akurasi', 'Overall 86%, kappa 0,81'], ['Data', 'Sentinel-2, DEMNAS']] }),
        proj('Kuliah kerja lapangan pesisir selatan', '2023', 'Ketua kelompok', 'Profil pantai, pemetaan penggunaan lahan, dan wawancara nelayan.', 'Laporan dan peta abrasi 5 tahun.'),
      ]),
      S.skills('Keahlian', { SIG: ['QGIS', 'ArcGIS Pro', 'Google Earth Engine'], Lapangan: ['GPS', 'Survei penggunaan lahan', 'Wawancara'] }),
    ],
  }),
];
