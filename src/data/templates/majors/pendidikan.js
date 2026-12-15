import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'pendidikan';

export default [
  T('pgsd', K, 'Pendidikan Guru Sekolah Dasar (PGSD)', 'komunitas-jingga', 'Kelas Ceria', 'Praktik mengajar, media pembelajaran, dan perkembangan siswa.', {
    person: person('Nur Azizah, S.Pd.', 'Guru SD', { univ: 'Universitas Pendidikan Indonesia', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk guru kelas SD' },
      'Saya mengajar kelas 4 selama PPL dan belajar bahwa anak yang paling ribut sering kali yang paling ingin didengar. Saya membuat media dari kardus bekas dan permainan kelompok agar matematika tidak menakutkan.'),
    highlights: hl(['16', 'minggu PPL di kelas 4'], ['+21', 'kenaikan rata-rata nilai pecahan'], ['12', 'media ajar dibuat'], ['PPG', 'lulus 2025']),
    sections: [
      S.exp('Praktik mengajar', [
        exp('Agu–Des 2024', 'Guru praktikan kelas 4', 'SD negeri, Kota Bandung', ['Mengajar 32 siswa untuk mata pelajaran Matematika, IPAS, dan Bahasa Indonesia.', 'Menyusun modul ajar Kurikulum Merdeka dan asesmen diagnostik awal.']),
      ]),
      S.proj('Pembelajaran pilihan', [
        proj('Pecahan dengan pizza kardus', '2024', 'Penelitian tindakan kelas', 'Dua siklus PTK dengan media potongan lingkaran dari kardus dan permainan "toko pizza".', 'Rata-rata nilai naik dari 58 ke 79; ketuntasan dari 41% ke 84%.', { specs: [['Siklus', '2'], ['Subjek', '32 siswa']] }),
        proj('Pojok baca kelas', '2024', 'Penggagas', 'Rak dari peti buah dan jurnal membaca harian.', 'Siswa membaca rata-rata 3 buku per bulan.'),
      ]),
      S.table('Asesmen pecahan', ['Tahap', 'Rata-rata', 'Ketuntasan'], [
        ['Pra-siklus', '58', '41%'],
        ['Siklus I', '70', '66%'],
        ['Siklus II', '79', '84%'],
      ]),
      S.quote('Bu Azizah sabar dengan anak-anak yang tertinggal dan selalu punya cara baru untuk menjelaskan.', 'Ibu Ratna', 'guru pamong kelas 4'),
    ],
  }),

  T('pg-paud', K, 'Pendidikan Guru PAUD', 'komunitas-mawar', 'Bermain', 'Kegiatan bermain, observasi perkembangan, dan kerja sama orang tua.', {
    person: person('Rahayu Widyaningsih, S.Pd.', 'Guru PAUD', { univ: 'Universitas Negeri Yogyakarta', year: 'Lulus 2025', loc: 'Sleman', status: 'Terbuka untuk guru TK atau PAUD' },
      'Saya percaya anak belajar paling banyak saat bermain dengan bahan yang bisa mereka sentuh. Catatan observasi saya selalu berisi apa yang anak lakukan, bukan label tentang anak itu.'),
    highlights: hl(['18', 'anak dalam kelompok B'], ['40', 'kegiatan main dirancang'], ['6', 'pertemuan orang tua'], ['1', 'buku panduan main']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan kelompok B', 'TK swasta, Sleman', ['Merancang kegiatan main sentra balok dan bahan alam.', 'Menyusun catatan anekdot dan hasil karya sebagai asesmen.'])]),
      S.proj('Kegiatan pilihan', [
        proj('Pasar-pasaran dari daun', '2024', 'Perancang', 'Bermain peran jual-beli dengan daun sebagai uang untuk mengenal bilangan dan komunikasi.', 'Anak menggunakan konsep lebih banyak dan lebih sedikit secara mandiri.'),
        proj('Kelas orang tua: membaca bersama', '2024', 'Fasilitator', 'Enam pertemuan tentang cara membacakan buku untuk anak di rumah.', '14 keluarga rutin mengisi jurnal membaca.'),
      ]),
      S.cred('Pelatihan', [cred('Deteksi dini tumbuh kembang', 'Puskesmas & dinas pendidikan', 2024), cred('Pendidik PAUD dasar', 'Himpunan pendidik PAUD', 2023)]),
    ],
  }),

  T('bimbingan-konseling', K, 'Bimbingan & Konseling', 'komunitas-biru', 'Ruang BK', 'Layanan BK, program sekolah, dan konseling yang etis.', {
    person: person('Dimas Prasetyo, S.Pd.', 'Guru BK', { univ: 'Universitas Negeri Malang', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk guru BK SMP/SMA' },
      'Saya ingin ruang BK dikenal sebagai tempat yang aman, bukan tempat siswa yang dihukum. Selama PPL saya menyusun program layanan berdasarkan asesmen kebutuhan siswa, bukan asumsi.'),
    highlights: hl(['286', 'siswa mengisi asesmen kebutuhan'], ['34', 'sesi konseling individu'], ['8', 'bimbingan klasikal'], ['−37%', 'keterlambatan kelas binaan']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru BK praktikan', 'SMP negeri, Kota Malang', ['Asesmen kebutuhan siswa dengan AUM dan DCM.', 'Konseling individu dan kelompok dengan supervisi guru BK.'])]),
      S.proj('Program', [
        proj('Program pencegahan perundungan', '2024', 'Perancang & fasilitator', 'Bimbingan klasikal, kotak cerita anonim, dan pelatihan teman sebaya.', 'Laporan perundungan tertangani naik, karena siswa berani melapor.'),
        proj('Konseling kelompok manajemen waktu', '2024', 'Konselor', '6 sesi untuk siswa sering terlambat.', 'Keterlambatan turun 37% di kelas binaan.'),
      ]),
      S.text('Catatan etika', ['Seluruh kasus konseling dirahasiakan. Contoh dalam portofolio ini disusun tanpa identitas siswa.']),
    ],
  }),

  T('pend-bahasa-inggris', K, 'Pendidikan Bahasa Inggris', 'editorial-navy', 'Lesson Plan', 'Praktik mengajar, materi ajar, dan kemampuan bahasa.', {
    person: person('Grace Natalia Pangaribuan, S.Pd.', 'Guru bahasa Inggris', { univ: 'Universitas Negeri Medan', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk guru SMA atau tutor IELTS' },
      'Saya mengajar bahasa Inggris dengan sedikit hafalan dan banyak percakapan. Siswa saya membuat siniar pendek tentang kampung mereka sendiri, dan itu lebih memotivasi dari ujian mana pun.'),
    highlights: hl(['IELTS 7.5', 'skor'], ['3', 'kelas SMA diajar'], ['24', 'episode siniar siswa'], ['TKT', 'sertifikat mengajar']),
    sections: [
      S.exp('Pengalaman mengajar', [
        exp('Agu–Des 2024', 'Guru praktikan', 'SMA negeri, Medan', ['Mengajar kelas X dengan pendekatan task-based learning.']),
        exp('2022–2025', 'Tutor', 'Lembaga kursus bahasa', ['Kelas persiapan IELTS dan percakapan untuk 60 siswa dewasa.']),
      ]),
      S.proj('Proyek kelas', [proj('Podcast kampungku', '2024', 'Perancang tugas', 'Siswa berkelompok membuat siniar 3 menit tentang tempat di sekitar rumah mereka.', '24 episode; skor rubrik berbicara naik rata-rata 1,2 poin.')]),
      S.cred('Sertifikasi', [cred('IELTS Academic 7.5', 'Lembaga resmi ujian', 2024), cred('Teaching Knowledge Test (TKT)', 'Lembaga sertifikasi bahasa', 2024)]),
    ],
  }),

  T('pend-matematika', K, 'Pendidikan Matematika', 'swiss-biru', 'Pecahan', 'Praktik mengajar, media, dan riset pembelajaran matematika.', {
    person: person('Rizki Aditya, S.Pd.', 'Guru matematika', { univ: 'Universitas Negeri Surabaya', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk guru SMP/SMA' },
      'Saya mengajar matematika dari masalah sehari-hari: ongkos parkir, diskon, dan jadwal kereta. Siswa boleh salah selama bisa menjelaskan langkahnya.'),
    highlights: hl(['+18', 'kenaikan rata-rata nilai SPLDV'], ['GeoGebra', 'media utama'], ['2', 'artikel'], ['36', 'LKPD dibuat']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMP negeri, Surabaya', ['Mengajar kelas VIII; merancang LKPD berbasis masalah kontekstual.'])]),
      S.proj('Riset', [proj('Pendekatan PMRI untuk SPLDV', '2024', 'Skripsi', 'Kelas eksperimen dan kontrol dengan konteks belanja di pasar.', 'Nilai kelas eksperimen 18 poin lebih tinggi; signifikan pada α 5%.', { specs: [['Desain', 'Quasi-experiment'], ['Subjek', '2 kelas, 64 siswa']] })]),
      S.pub('Publikasi', [pub('Aditya R. Konteks belanja pasar untuk SPLDV dalam PMRI.', 'Jurnal pendidikan matematika', 2025)]),
      S.skills('Keahlian', { Media: ['GeoGebra', 'Desmos', 'Alat peraga'], Asesmen: ['Soal HOTS', 'Rubrik penilaian'] }),
    ],
  }),

  T('pend-biologi', K, 'Pendidikan Biologi / IPA', 'lapangan-hutan', 'Praktikum', 'Praktikum, pembelajaran berbasis lingkungan, dan riset pendidikan.', {
    person: person('Siti Nurhaliza, S.Pd.', 'Guru biologi', { univ: 'Universitas Negeri Padang', year: 'Lulus 2025', loc: 'Padang', status: 'Terbuka untuk guru biologi atau IPA' },
      'Saya membawa kelas biologi keluar kelas: ke kebun sekolah, selokan, dan pasar ikan. Praktikum sederhana dengan bahan murah membuat siswa bertanya lebih banyak.'),
    highlights: hl(['14', 'praktikum murah dirancang'], ['1', 'kebun sekolah dihidupkan'], ['+23%', 'keterampilan proses sains'], ['32', 'siswa per kelas']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMA negeri, Padang', ['Mengajar kelas XI materi sistem pencernaan dan ekosistem.'])]),
      S.proj('Pembelajaran', [
        proj('Praktikum enzim dengan nanas dan agar-agar', '2024', 'Perancang', 'Siswa menguji pengaruh suhu pada enzim bromelin dengan bahan dapur.', 'Laporan praktikum menunjukkan kemampuan merumuskan variabel meningkat.'),
        proj('Ekosistem selokan sekolah', '2024', 'Pembimbing', 'Pengamatan organisme air dan pencemaran sederhana.', 'Hasil dipamerkan di hari lingkungan sekolah.'),
      ]),
      S.cred('Pelatihan', [cred('Keselamatan laboratorium sekolah', 'Dinas pendidikan', 2024)]),
    ],
  }),

  T('pend-bahasa-indonesia', K, 'Pendidikan Bahasa & Sastra Indonesia', 'editorial-krem', 'Mading', 'Pengajaran menulis, literasi, dan karya siswa.', {
    person: person('Muhammad Rafi Hidayat, S.Pd.', 'Guru bahasa Indonesia', { univ: 'Universitas Pendidikan Indonesia', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk guru SMP/SMA' },
      'Saya ingin siswa menulis karena punya sesuatu untuk dikatakan. Di kelas saya, mading kembali hidup dan setiap tulisan dibaca oleh teman sekelas sebelum dinilai guru.'),
    highlights: hl(['86', 'tulisan siswa terbit di mading'], ['1', 'antologi siswa'], ['UKBI', 'Unggul'], ['4', 'lomba siswa dibimbing']),
    sections: [
      S.exp('Praktik', [exp('Agu–Des 2024', 'Guru praktikan', 'SMP negeri, Bandung', ['Pembelajaran teks eksposisi dan cerpen dengan umpan balik teman sebaya.'])]),
      S.works('Karya bersama siswa', [
        { title: 'Antologi "Jalan ke Sekolah"', year: 2024, medium: 'Kumpulan 32 cerpen siswa', place: 'Diterbitkan sekolah', role: 'Penyunting' },
        { title: 'Mading tematik bulanan', year: 2024, medium: '4 edisi', place: 'Sekolah', role: 'Pembina' },
      ]),
      S.cred('Sertifikasi', [cred('UKBI predikat Unggul', 'Badan Bahasa', 2024)]),
    ],
  }),

  T('pjkr', K, 'Pendidikan Jasmani (PJKR)', 'swiss-jingga', 'Lapangan', 'Mengajar penjas, melatih, dan prestasi.', {
    person: person('Yosua Manurung, S.Pd.', 'Guru penjas dan pelatih bola voli', { univ: 'Universitas Negeri Medan', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk guru PJOK atau pelatih' },
      'Saya ingin pelajaran olahraga jadi waktu yang ditunggu semua siswa, bukan hanya yang atletis. Saya juga melatih tim bola voli sekolah dengan program yang tercatat dan terukur.'),
    highlights: hl(['Juara 2', 'voli putra tingkat kota'], ['C', 'lisensi pelatih'], ['6', 'kelas diajar'], ['+14%', 'VO₂max tim dalam 10 minggu']),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru PJOK praktikan', 'SMA negeri, Medan', ['Mengajar 6 kelas dengan modifikasi permainan untuk semua kemampuan.']),
        exp('2023–2025', 'Pelatih', 'Ekstrakurikuler bola voli', ['Program latihan 3 kali seminggu dan pemantauan kebugaran.']),
      ]),
      S.table('Tes kebugaran tim (rata-rata)', ['Tes', 'Awal', 'Minggu ke-10'], [
        ['Bleep test (VO₂max)', '38,4', '43,8'],
        ['Vertical jump', '52 cm', '58 cm'],
        ['Shuttle run', '11,2 s', '10,4 s'],
      ]),
      S.cred('Sertifikasi', [cred('Lisensi pelatih bola voli tingkat C', 'Federasi bola voli', 2024), cred('Pertolongan pertama cedera olahraga', 'PMI', 2024)]),
    ],
  }),

  T('teknologi-pendidikan', K, 'Teknologi Pendidikan', 'terminal-terang', 'Kursus', 'Desain instruksional, media, dan pembelajaran daring.', {
    person: person('Annisa Fitri Ramadhani, S.Pd.', 'Instructional designer', { univ: 'Universitas Negeri Jakarta', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk instructional designer atau L&D' },
      'Saya merancang pelatihan daring yang diselesaikan peserta, bukan hanya didaftari. Prosesnya dimulai dari analisis kebutuhan dan berakhir dengan data siapa yang berhenti di modul mana.'),
    highlights: hl(['78%', 'tingkat penyelesaian kursus'], ['4', 'kursus daring dirancang'], ['ADDIE', 'model desain'], ['1.200', 'peserta']),
    sections: [
      S.proj('Proyek', [
        proj('Kursus daring keselamatan kerja untuk karyawan baru', '2024', 'Magang L&D', 'Analisis kebutuhan, storyboard, video mikro 4 menit, dan kuis skenario.', 'Penyelesaian 78% (sebelumnya 31%); skor post-test rata-rata 86.', { tags: ['Articulate Storyline', 'Moodle', 'ADDIE'] }),
        proj('Video pembelajaran IPA SD', '2023', 'Penulis naskah & editor', '10 video pendek dengan animasi sederhana.', 'Dipakai di 6 SD mitra.', { tags: ['Premiere', 'Canva'] }),
      ]),
      S.skills('Keahlian', { Desain: ['ADDIE', 'Storyboard', 'Analisis kebutuhan'], Alat: ['Articulate', 'Moodle', 'Premiere', 'Figma'] }),
    ],
  }),

  T('pendidikan-luar-biasa', K, 'Pendidikan Luar Biasa', 'komunitas-zaitun', 'Setiap Anak', 'Pendampingan anak berkebutuhan khusus dan pendidikan inklusif.', {
    person: person('Lestari Handayani, S.Pd.', 'Guru pendidikan khusus', { univ: 'Universitas Negeri Surabaya', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk SLB atau guru pendamping khusus' },
      'Saya mendampingi anak dengan hambatan pendengaran dan autisme di sekolah inklusif. Setiap anak punya program individual yang saya susun bersama orang tua dan guru kelas.'),
    highlights: hl(['8', 'anak didampingi'], ['8', 'PPI disusun'], ['BISINDO', 'tingkat menengah'], ['2', 'sekolah inklusif']),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru praktikan', 'SLB negeri, Surabaya', ['Mengajar kelas rungu wicara dengan BISINDO dan media visual.']),
        exp('2023–2024', 'Guru pendamping khusus (paruh waktu)', 'SD inklusif', ['Mendampingi 2 anak autisme dengan jadwal visual dan penguatan positif.']),
      ]),
      S.proj('Program individual (disamarkan)', [proj('PPI kemandirian makan dan berpakaian', '2024', 'Penyusun', 'Analisis tugas, latihan bertahap, dan catatan harian bersama orang tua.', 'Anak mandiri mengenakan seragam dalam 8 minggu.')]),
      S.cred('Pelatihan', [cred('Bahasa Isyarat Indonesia (BISINDO) menengah', 'Komunitas Tuli setempat', 2024)]),
    ],
  }),

  T('ilmu-keolahragaan', K, 'Ilmu Keolahragaan / Kepelatihan', 'metrik-emas', 'Performa', 'Program latihan, tes fisik, dan analisis performa atlet.', {
    person: person('Ricky Febrian, S.Or.', 'Sport scientist / strength & conditioning', { univ: 'Universitas Negeri Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk klub atau pusat pelatihan atlet' },
      'Saya merancang program latihan berdasarkan data tes, lalu memantau beban harian agar atlet tidak cedera menjelang kompetisi. Saya bekerja paling lama dengan tim sepak bola U-17.'),
    highlights: hl(['22', 'atlet dipantau'], ['−40%', 'cedera otot selama musim'], ['GPS', 'pemantauan beban'], ['C', 'lisensi pelatih fisik']),
    sections: [
      S.exp('Pengalaman', [exp('2024', 'Asisten pelatih fisik', 'Akademi sepak bola U-17', ['Tes fisik awal-tengah-akhir musim dan pemantauan RPE harian.'])]),
      S.table('Hasil tes fisik (rata-rata tim)', ['Tes', 'Pra-musim', 'Tengah musim'], [
        ['Yo-Yo IR1', '1.360 m', '1.720 m'],
        ['Sprint 30 m', '4,42 s', '4,31 s'],
        ['CMJ', '41 cm', '45 cm'],
      ]),
      S.proj('Riset', [proj('Beban latihan akut:kronis dan risiko cedera', '2024', 'Skripsi', 'Analisis RPE dan data GPS 22 pemain selama 20 minggu.', 'Rasio di atas 1,5 berkaitan dengan peningkatan cedera otot.')]),
      S.cred('Sertifikasi', [cred('Pelatih fisik tingkat C', 'Asosiasi pelatih fisik', 2024)]),
    ],
  }),
];
