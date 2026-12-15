import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'pendidikan';

export default [
  T('pend-fisika', K, 'Pendidikan Fisika', 'blueprint-hijau', 'Praktikum Murah', 'Praktikum sederhana, media digital, dan riset pembelajaran fisika.', {
    person: person('Ardiansyah Putra, S.Pd.', 'Guru fisika', { univ: 'Universitas Negeri Makassar', year: 'Lulus 2025', loc: 'Makassar', status: 'Terbuka untuk guru fisika SMA' },
      'Saya mengajar fisika dengan alat dari pasar: botol bekas, pipa paralon, dan ponsel siswa sebagai sensor. Siswa lebih percaya pada hukum Newton setelah mengukurnya sendiri.'),
    highlights: hl(['12', 'praktikum biaya rendah'], ['+24', 'kenaikan rata-rata pemahaman konsep'], ['phyphox', 'sensor ponsel'], ['1', 'artikel']),
    sections: [
      S.proj('Pembelajaran', [proj('Mengukur percepatan gravitasi dengan sensor ponsel', '2024', 'Perancang praktikum', 'Siswa menjatuhkan ponsel di atas bantal dan merekam data akselerometer, lalu membandingkan dengan bandul sederhana.', 'Rerata hasil 9,74 m/s²; skor tes konsep naik dari 51 ke 75.', { specs: [['Kelas', 'X, 2 rombel'], ['Biaya alat', '< Rp50.000']] })]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMA negeri, Makassar', ['Mengajar kinematika dan dinamika dengan praktikum mingguan.'])]),
      S.pub('Publikasi', [pub('Putra A. Sensor ponsel untuk praktikum kinematika di sekolah dengan alat terbatas.', 'Jurnal pendidikan fisika', 2025)]),
    ],
  }),

  T('pend-kimia', K, 'Pendidikan Kimia', 'klinis-karang', 'Tabung Reaksi', 'Praktikum aman, kimia dalam kehidupan, dan media pembelajaran.', {
    person: person('Laila Fitriani, S.Pd.', 'Guru kimia', { univ: 'Universitas Negeri Padang', year: 'Lulus 2025', loc: 'Bukittinggi', status: 'Terbuka untuk guru kimia SMA/MA' },
      'Saya membawa kimia ke dapur: indikator asam basa dari kunyit, elektrolisis garam, dan laju reaksi dari tablet vitamin. Keselamatan laboratorium saya ajarkan sejak pertemuan pertama.'),
    highlights: hl(['10', 'praktikum bahan rumah tangga'], ['0', 'insiden laboratorium'], ['36', 'LKPD dibuat'], ['+19', 'kenaikan rata-rata nilai']),
    sections: [
      S.proj('Pembelajaran', [proj('Indikator alami dari bahan dapur', '2024', 'Penelitian tindakan kelas', 'Siswa membuat indikator dari kunyit, kol ungu, dan bunga telang lalu menguji cairan di rumah.', 'Ketuntasan materi asam basa naik dari 48% ke 86%.')]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'MAN, Bukittinggi', ['Mengajar kelas XI dan mengelola inventaris bahan laboratorium.'])]),
      S.cred('Pelatihan', [cred('Keselamatan laboratorium kimia sekolah', 'MGMP kimia', 2024)]),
    ],
  }),

  T('pend-sejarah', K, 'Pendidikan Sejarah', 'editorial-hijau', 'Jejak Kota', 'Pembelajaran sejarah berbasis sumber, situs, dan cerita lokal.', {
    person: person('Bayu Aji Nugroho, S.Pd.', 'Guru sejarah', { univ: 'Universitas Negeri Semarang', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk guru sejarah SMA' },
      'Saya mengajak siswa membaca sumber, bukan menghafal tahun. Proyek favorit saya adalah jelajah kota lama, di mana siswa mewawancarai warga tentang bangunan di sekitar sekolah.'),
    sections: [
      S.works('Pembelajaran & karya', [
        { title: 'Jelajah Kota Lama Semarang', year: 2024, medium: 'Pembelajaran lapangan, 2 kelas', place: 'SMA negeri, Semarang', note: 'Siswa menyusun 18 kartu cerita bangunan dari arsip foto dan wawancara.', role: 'Perancang' },
        { title: 'Membaca surat kabar lama', year: 2024, medium: 'LKPD berbasis sumber primer', place: 'Kelas XI', role: 'Penyusun' },
        { title: 'Podcast "Kakek Bercerita"', year: 2023, medium: '6 episode sejarah lisan', place: 'Proyek kuliah', role: 'Produser' },
      ]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMA negeri, Semarang', ['Mengajar sejarah Indonesia kelas X dan XI.'])]),
    ],
  }),

  T('pend-geografi', K, 'Pendidikan Geografi', 'lapangan-sungai', 'Peta Sekolah', 'Pembelajaran berbasis peta, lapangan, dan mitigasi bencana.', {
    person: person('Rina Marlina, S.Pd.', 'Guru geografi', { univ: 'Universitas Pendidikan Indonesia', year: 'Lulus 2025', loc: 'Cianjur', status: 'Terbuka untuk guru geografi atau fasilitator sekolah siaga bencana' },
      'Saya mengajar geografi dengan peta yang digambar siswa sendiri: rute ke sekolah, titik rawan longsor, dan jalur evakuasi. Di daerah rawan gempa, pelajaran ini bisa menyelamatkan nyawa.'),
    highlights: hl(['1', 'peta jalur evakuasi sekolah'], ['420', 'siswa ikut simulasi'], ['QGIS', 'dikenalkan ke siswa'], ['SPAB', 'fasilitator']),
    sections: [
      S.proj('Pembelajaran', [proj('Peta risiko dan evakuasi sekolah', '2024', 'Perancang & pembina', 'Siswa memetakan titik bahaya di sekitar sekolah dengan GPS ponsel, lalu menyusun jalur evakuasi bersama guru dan BPBD.', 'Simulasi evakuasi 420 siswa selesai dalam 6 menit 40 detik.')]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMA negeri, Cianjur', ['Mengajar mitigasi bencana dan dinamika litosfer.'])]),
      S.cred('Pelatihan', [cred('Fasilitator Satuan Pendidikan Aman Bencana', 'BPBD kabupaten', 2024)]),
    ],
  }),

  T('ppkn', K, 'Pendidikan Pancasila & Kewarganegaraan', 'swiss-merah', 'Musyawarah', 'Pembelajaran kewarganegaraan aktif, diskusi, dan proyek warga.', {
    person: person('Yohanes Bili Ndolu, S.Pd.', 'Guru PPKn', { univ: 'Universitas Nusa Cendana', year: 'Lulus 2025', loc: 'Kupang', status: 'Terbuka untuk guru PPKn SMP/SMA' },
      'Saya mengajar kewarganegaraan dengan latihan nyata: simulasi sidang, musyawarah kelas, dan proyek kecil di lingkungan sekolah. Siswa belajar berbeda pendapat tanpa saling merendahkan.'),
    highlights: hl(['6', 'simulasi sidang & musyawarah'], ['3', 'proyek warga siswa'], ['P5', 'fasilitator projek'], ['32', 'siswa per kelas']),
    sections: [
      S.proj('Pembelajaran', [
        proj('Simulasi sidang DPRD tentang sampah plastik', '2024', 'Perancang', 'Siswa berperan sebagai fraksi, pemerintah, dan warga, lalu menyusun rancangan aturan sekolah.', 'Aturan kantin bebas kantong plastik disepakati OSIS.'),
        proj('Projek Penguatan Profil Pelajar Pancasila: kearifan lokal', '2024', 'Fasilitator', 'Siswa mendokumentasikan tradisi gotong royong di kampung masing-masing.', 'Pameran 14 karya dokumentasi di sekolah.'),
      ]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMP negeri, Kupang', ['Mengajar kelas VIII dan membina OSIS.'])]),
    ],
  }),

  T('pend-ekonomi', K, 'Pendidikan Ekonomi / Akuntansi', 'metrik-teal', 'Koperasi Sekolah', 'Pembelajaran ekonomi, literasi keuangan, dan koperasi siswa.', {
    person: person('Nur Hasanah, S.Pd.', 'Guru ekonomi', { univ: 'Universitas Negeri Surabaya', year: 'Lulus 2025', loc: 'Sidoarjo', status: 'Terbuka untuk guru ekonomi atau akuntansi SMK' },
      'Saya mengajar ekonomi lewat koperasi sekolah yang dikelola siswa sendiri, dari pembelian stok sampai rapat anggota. Laporan keuangan menjadi nyata ketika uangnya milik mereka.'),
    highlights: hl(['Rp18 jt', 'omzet koperasi siswa per semester'], ['24', 'pengurus siswa dilatih'], ['+21', 'kenaikan nilai literasi keuangan'], ['1', 'buku saku']),
    sections: [
      S.proj('Pembelajaran', [proj('Koperasi siswa sebagai laboratorium ekonomi', '2024', 'Pembina', 'Pelatihan pencatatan, stok opname bulanan, dan rapat anggota tahunan siswa.', 'Laporan SHU disusun siswa dan dipresentasikan di depan anggota.')]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMA negeri, Sidoarjo', ['Mengajar ekonomi kelas X materi lembaga keuangan dan literasi keuangan.'])]),
      S.cred('Pelatihan', [cred('Edukator literasi keuangan', 'Program literasi keuangan nasional', 2024)]),
    ],
  }),

  T('pend-seni', K, 'Pendidikan Seni (Rupa, Musik, Tari)', 'studio-kuning', 'Kelas Seni', 'Pembelajaran seni budaya, pameran, dan pentas siswa.', {
    person: person('Galuh Ayu Pramesti, S.Pd.', 'Guru seni budaya', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Bantul', status: 'Terbuka untuk guru seni budaya' },
      'Saya mengajar seni sebagai cara siswa melihat lingkungannya. Pameran akhir semester kelas saya memakai bahan bekas dari kampung sendiri dan didampingi perajin setempat.'),
    sections: [
      S.works('Karya & kegiatan siswa', [
        { title: 'Pameran "Barang Bekas Bercerita"', year: 2024, medium: '64 karya siswa', place: 'SMP negeri, Bantul', note: 'Siswa belajar teknik dari perajin gerabah dan anyaman setempat.', role: 'Kurator & guru' },
        { title: 'Pentas tari kreasi kelas VIII', year: 2024, medium: 'Pertunjukan 12 menit', place: 'Pentas akhir semester', role: 'Pembina' },
        { title: 'Modul menggambar wajah dengan cermin', year: 2023, medium: 'Modul ajar 4 pertemuan', place: 'Proyek kuliah', role: 'Penyusun' },
      ]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan seni budaya', 'SMP negeri, Bantul', ['Mengajar seni rupa dan seni tari kelas VII–VIII.'])]),
    ],
  }),

  T('pend-teknik', K, 'Pendidikan Teknik (Elektro, Mesin, Bangunan)', 'blueprint-tembaga', 'Bengkel SMK', 'Mengajar di SMK, jobsheet, dan kerja sama industri.', {
    person: person('Eko Prasetyo, S.Pd.', 'Guru produktif teknik instalasi listrik', { univ: 'Universitas Negeri Yogyakarta', year: 'Lulus 2025', loc: 'Klaten', status: 'Terbuka untuk guru produktif SMK atau instruktur BLK' },
      'Saya mengajar instalasi listrik di bengkel SMK dengan standar yang sama seperti di proyek: gambar kerja, K3, dan uji tahanan isolasi sebelum dinyalakan. Siswa saya lulus uji kompetensi karena terbiasa dengan prosedurnya.'),
    highlights: hl(['94%', 'siswa lulus uji kompetensi'], ['18', 'jobsheet disusun'], ['2', 'mitra industri'], ['BNSP', 'asesor kompetensi (pelatihan)']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMK negeri, Klaten', ['Mengajar instalasi penerangan dan tenaga; menyusun 18 jobsheet berbasis standar kompetensi.'])]),
      S.proj('Program', [proj('Kelas industri bersama kontraktor listrik', '2024', 'Penghubung', 'Siswa kelas XI mengikuti 2 minggu pekerjaan instalasi rumah tinggal di bawah supervisi teknisi.', '12 siswa direkrut untuk magang berikutnya.')]),
      S.cred('Sertifikasi', [cred('Teknisi instalasi listrik', 'BNSP', 2024), cred('K3 Listrik', 'Kemnaker RI', 2024)]),
    ],
  }),

  T('pendidikan-masyarakat', K, 'Pendidikan Masyarakat / Luar Sekolah', 'komunitas-jingga', 'Belajar Bersama', 'Program kesetaraan, pelatihan warga, dan pemberdayaan.', {
    person: person('Ahmad Syarifudin, S.Pd.', 'Fasilitator pendidikan masyarakat', { univ: 'Universitas Negeri Malang', year: 'Lulus 2025', loc: 'Pasuruan', status: 'Terbuka untuk PKBM, LSM, atau program pelatihan' },
      'Saya mengajar orang dewasa yang dulu putus sekolah: buruh pabrik, ibu rumah tangga, dan pemuda desa. Kelas paket C malam hari mengajarkan saya untuk menyesuaikan materi dengan jam kerja dan kelelahan peserta.'),
    highlights: hl(['36', 'warga belajar paket C'], ['29', 'lulus ujian kesetaraan'], ['2', 'pelatihan keterampilan'], ['4', 'tutor relawan dilatih']),
    sections: [
      S.proj('Program', [
        proj('Kelas paket C malam untuk pekerja pabrik', '2024', 'Tutor', 'Jadwal 3 malam seminggu, modul ringkas, dan belajar kelompok via WhatsApp.', '29 dari 36 warga belajar lulus ujian kesetaraan.'),
        proj('Pelatihan menjahit untuk ibu rumah tangga', '2023', 'Penyelenggara', 'Kerja sama dengan konveksi lokal untuk 20 peserta.', '8 peserta mendapat pesanan rutin dari konveksi.'),
      ]),
      S.exp('Pengalaman', [exp('2023–2025', 'Tutor', 'PKBM kecamatan', ['Mengajar Bahasa Indonesia dan Matematika paket B dan C.'])]),
    ],
  }),

  T('manajemen-pendidikan', K, 'Manajemen / Administrasi Pendidikan', 'metrik-navy', 'Sekolah', 'Perencanaan sekolah, data pendidikan, dan penjaminan mutu.', {
    person: person('Dwi Lestari Ningsih, S.Pd.', 'Staf perencanaan dan mutu pendidikan', { univ: 'Universitas Negeri Jakarta', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk staf mutu sekolah, yayasan, atau dinas pendidikan' },
      'Saya membantu sekolah membaca data yang sudah dimilikinya: rapor pendidikan, kehadiran guru, dan hasil asesmen. Dari situ rencana kerja sekolah bisa disusun berdasarkan masalah nyata.'),
    highlights: hl(['3', 'sekolah didampingi'], ['1', 'RKAS berbasis data'], ['12', 'indikator mutu dipantau'], ['Dapodik', 'pengelolaan data']),
    sections: [
      S.proj('Pekerjaan', [proj('Perencanaan berbasis data rapor pendidikan', '2024', 'Magang', 'Identifikasi 3 masalah prioritas dari rapor pendidikan dan penyusunan program dalam RKAS.', 'Program literasi dan pelatihan asesmen guru masuk anggaran tahun berikutnya.')]),
      S.exp('Magang', [exp('2024', 'Magang', 'Yayasan pendidikan, Jakarta', ['Rekap data Dapodik, jadwal supervisi kelas, dan laporan mutu semesteran.'])]),
      S.skills('Keahlian', { Manajemen: ['Perencanaan sekolah', 'Penjaminan mutu', 'Supervisi'], Data: ['Dapodik', 'Excel', 'Looker Studio'] }),
    ],
  }),

  T('pend-informatika', K, 'Pendidikan Informatika / Teknologi Informasi', 'terminal-terang', 'Kelas Coding', 'Mengajar informatika, berpikir komputasional, dan proyek siswa.', {
    person: person('Fikri Maulana Akbar, S.Pd.', 'Guru informatika', { univ: 'Universitas Pendidikan Ganesha', year: 'Lulus 2025', loc: 'Singaraja', status: 'Terbuka untuk guru informatika SMP/SMA' },
      'Saya mengajar berpikir komputasional bahkan di kelas yang komputernya terbatas: kartu algoritma, permainan sortir, lalu baru layar. Proyek siswa saya menyelesaikan masalah kecil di sekolah sendiri.'),
    highlights: hl(['8', 'aplikasi proyek siswa'], ['Unplugged', 'kegiatan tanpa komputer'], ['32', 'siswa per kelas'], ['Bebras', 'pembina tantangan']),
    sections: [
      S.proj('Pembelajaran', [proj('Aplikasi presensi kantin sederhana karya siswa', '2024', 'Pembimbing', 'Siswa berkelompok membangun aplikasi dengan blok pemrograman untuk masalah di sekolah.', '8 aplikasi dipresentasikan; 1 dipakai OSIS untuk peminjaman alat olahraga.', { tags: ['App Inventor', 'Scratch', 'Spreadsheet'] })]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMP negeri, Singaraja', ['Mengajar informatika kelas VII dengan kegiatan unplugged dan pemrograman blok.'])]),
      S.cred('Pelatihan', [cred('Pembina tantangan Bebras', 'Komunitas Bebras Indonesia', 2024)]),
    ],
  }),

  T('pgmi', K, 'Pendidikan Guru Madrasah Ibtidaiyah (PGMI)', 'komunitas-hijau', 'Madrasah Ceria', 'Praktik mengajar di MI, pembinaan karakter, dan media ajar.', {
    person: person('Siti Fatimah Az-Zahra, S.Pd.', 'Guru kelas MI', { univ: 'UIN Maulana Malik Ibrahim Malang', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk guru kelas madrasah ibtidaiyah' },
      'Saya mengajar anak-anak MI dengan lagu, cerita, dan permainan. Pembiasaan pagi seperti membaca doa dan merapikan sandal bersama ternyata menjadi pelajaran karakter yang paling diingat.'),
    highlights: hl(['16', 'minggu PPL kelas 2'], ['14', 'media ajar dibuat'], ['+18', 'kenaikan rata-rata membaca'], ['28', 'siswa per kelas']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan kelas 2', 'MI swasta, Malang', ['Mengajar tematik dan membimbing pembiasaan pagi.'])]),
      S.proj('Pembelajaran', [proj('Kartu suku kata bergambar', '2024', 'Penelitian tindakan kelas', 'Permainan kartu suku kata untuk siswa yang belum lancar membaca.', 'Siswa lancar membaca naik dari 15 menjadi 24 dari 28 anak.')]),
      S.quote('Bu Fatimah sabar dan kreatif. Anak-anak yang biasanya diam jadi berani membaca di depan kelas.', 'Ibu Nur Aini', 'guru pamong kelas 2'),
    ],
  }),

  T('pend-bahasa-arab', K, 'Pendidikan Bahasa Arab', 'akademik-hijau', 'Muhadatsah', 'Mengajar bahasa Arab komunikatif dan pengembangan materi.', {
    person: person('Muhammad Ridwan Hakim, S.Pd.', 'Guru bahasa Arab', { univ: 'UIN Sunan Ampel Surabaya', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk guru bahasa Arab MTs/MA atau pesantren' },
      'Saya mengajar bahasa Arab untuk berbicara, bukan hanya menerjemahkan. Kelas saya dimulai dengan percakapan pendek tentang hal sehari-hari siswa: sarapan, perjalanan ke sekolah, dan pelajaran favorit.'),
    highlights: hl(['TOAFL 540', 'skor'], ['+22', 'kenaikan skor berbicara'], ['20', 'video muhadatsah siswa'], ['1', 'buku saku kosakata']),
    sections: [
      S.proj('Pembelajaran', [proj('Muhadatsah berbasis tugas', '2024', 'Perancang', 'Siswa membuat video percakapan 1 menit tentang kegiatan di rumah.', 'Skor rubrik berbicara naik dari 58 ke 80.')]),
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'MTs negeri, Surabaya', ['Mengajar kelas VIII dengan pendekatan komunikatif.'])]),
      S.cred('Sertifikasi', [cred('TOAFL', 'Pusat bahasa kampus', 2024)]),
    ],
  }),
];
