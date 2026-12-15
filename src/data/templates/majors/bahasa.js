import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'bahasa';

export default [
  T('sastra-indonesia', K, 'Sastra / Bahasa Indonesia', 'editorial-krem', 'Halaman', 'Tulisan, suntingan, dan karya sastra disusun seperti majalah.', {
    person: person('Laksmi Dewanti, S.S.', 'Penulis dan penyunting', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk editor atau penulis konten' },
      'Saya menyunting naskah dengan pensil merah dan rasa hormat pada suara penulisnya. Di luar itu saya menulis cerpen dan esai tentang kota kecil, pasar, dan orang-orang yang jarang masuk berita.'),
    highlights: hl(['14', 'buku ikut disunting'], ['9', 'cerpen terbit'], ['UKBI', 'Unggul'], ['1', 'antologi bersama']),
    sections: [
      S.works('Karya terbit', [
        { title: 'Pasar Kranggan Pukul Empat', year: 2024, medium: 'Cerpen', place: 'Rubrik sastra koran daerah' },
        { title: 'Ibu yang Menunggu Kereta Terakhir', year: 2024, medium: 'Cerpen', place: 'Majalah sastra daring' },
        { title: 'Bahasa Iklan di Angkot Kita', year: 2023, medium: 'Esai', place: 'Kolom bahasa media daring' },
        { title: 'Tanah yang Dijual Murah', year: 2023, medium: 'Antologi cerpen bersama', place: 'Penerbit indie, Yogyakarta' },
      ]),
      S.exp('Pengalaman', [
        exp('2024', 'Penyunting magang', 'Penerbit buku umum, Yogyakarta', ['Menyunting 14 naskah nonfiksi dan fiksi sesuai EYD Edisi V.', 'Menyusun lembar gaya selingkung untuk lini buku anak.']),
        exp('2023', 'Penulis lepas', 'Media daring', ['Menulis 30 artikel tentang bahasa dan sastra.']),
      ]),
      S.cred('Sertifikasi', [cred('UKBI predikat Unggul', 'Badan Pengembangan dan Pembinaan Bahasa', 2024)]),
    ],
  }),

  T('sastra-inggris', K, 'Sastra / Bahasa Inggris', 'editorial-navy', 'Terjemahan', 'Penerjemahan, penulisan, dan kajian sastra Inggris.', {
    person: person('Nathaniel Gunawan, S.Hum.', 'Penerjemah dan penulis', { univ: 'Universitas Kristen Petra', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk penerjemah atau content writer' },
      'Saya menerjemahkan agar pembaca lupa bahwa mereka sedang membaca terjemahan. Pengalaman saya mencakup subtitle film dokumenter, dokumen bisnis, dan cerita anak.'),
    highlights: hl(['180.000', 'kata diterjemahkan'], ['IELTS 8.0', 'skor'], ['3', 'film dokumenter disubtitle'], ['1', 'publikasi kajian']),
    sections: [
      S.table('Portofolio terjemahan', ['Jenis', 'Arah', 'Volume', 'Klien'], [
        ['Subtitle dokumenter', 'EN → ID', '3 film', 'Festival film (relawan)'],
        ['Dokumen perusahaan', 'ID → EN', '64.000 kata', 'Agensi penerjemahan (magang)'],
        ['Buku cerita anak', 'EN → ID', '12 judul', 'Penerbit pendidikan'],
      ]),
      S.pub('Kajian', [pub('Gunawan N. Strategi penerjemahan humor dalam subtitle sitkom Amerika.', 'Jurnal mahasiswa sastra', 2025)]),
      S.exp('Pengalaman', [exp('Jan–Jun 2024', 'Penerjemah magang', 'Agensi penerjemahan, Surabaya', ['Menerjemahkan dan menyunting silang dokumen bisnis dengan CAT tool.'])]),
      S.skills('Keahlian', { Bahasa: ['Inggris (C2)', 'Indonesia'], Alat: ['Trados', 'Aegisub', 'Glosarium & QA'] }),
    ],
  }),

  T('sastra-jepang', K, 'Sastra / Bahasa Jepang', 'swiss-merah', 'Nihongo', 'Kemampuan bahasa, penerjemahan, dan pengalaman lintas budaya.', {
    person: person('Ayu Rahmawati, S.S.', 'Penerjemah dan juru bahasa Jepang', { univ: 'Universitas Brawijaya', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk penerjemah atau staf perusahaan Jepang' },
      'Saya belajar bahasa Jepang dari buku teks, lalu benar-benar memakainya saat setahun pertukaran di Osaka. Sekarang saya membantu menjembatani rapat, dokumen teknis, dan kebiasaan kerja yang berbeda.'),
    highlights: hl(['JLPT N2', 'sertifikat'], ['1 tahun', 'pertukaran pelajar di Jepang'], ['40', 'jam juru bahasa rapat'], ['6', 'manual diterjemahkan']),
    sections: [
      S.exp('Pengalaman', [
        exp('2023–2024', 'Mahasiswa pertukaran', 'Universitas di Osaka', ['Kuliah linguistik dan bahasa Jepang bisnis; kerja paruh waktu di toko buku.']),
        exp('Jul–Sep 2024', 'Juru bahasa magang', 'Pabrik komponen milik perusahaan Jepang, Pasuruan', ['Menerjemahkan rapat produksi harian dan 6 manual kerja ke bahasa Indonesia.']),
      ]),
      S.proj('Kajian', [proj('Ungkapan penolakan halus dalam bahasa Jepang dan Indonesia', '2024', 'Skripsi', 'Analisis kontrastif tuturan penolakan dalam 40 percakapan kerja.', 'Perbedaan pola penolakan dijadikan materi pelatihan singkat untuk staf lokal.')]),
      S.cred('Sertifikasi', [cred('JLPT N2', 'Japan Foundation', 2024), cred('J.TEST level C', 'Lembaga uji bahasa Jepang', 2024)]),
    ],
  }),

  T('sastra-arab', K, 'Bahasa & Sastra Arab', 'akademik-hijau', 'Khat', 'Kemampuan bahasa Arab, penerjemahan, dan kajian.', {
    person: person('Ahmad Fauzan Hakim, S.Hum.', 'Penerjemah bahasa Arab', { univ: 'UIN Syarif Hidayatullah Jakarta', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk penerjemah, pemandu, atau staf hubungan internasional' },
      'Saya menerjemahkan teks Arab modern dan klasik ke bahasa Indonesia yang enak dibaca. Pengalaman saya juga mencakup mendampingi tamu delegasi dan menerjemahkan dokumen resmi.'),
    highlights: hl(['TOAFL 560', 'skor'], ['2', 'buku terjemahan bersama'], ['3', 'kunjungan delegasi didampingi'], ['Juara 2', 'debat bahasa Arab nasional']),
    sections: [
      S.works('Terjemahan', [
        { title: 'Kumpulan cerpen Arab modern (terjemahan bersama)', year: 2024, medium: 'Buku', place: 'Penerbit sastra, Jakarta' },
        { title: 'Panduan layanan jemaah untuk petugas', year: 2023, medium: 'Dokumen', place: 'Lembaga penyelenggara perjalanan ibadah (magang)' },
      ]),
      S.proj('Kajian', [proj('Penerjemahan idiom dalam novel Arab modern', '2024', 'Skripsi', 'Analisis 120 idiom dan strategi penerjemahannya ke bahasa Indonesia.', 'Strategi parafrasa paling sering dipakai untuk menjaga keterbacaan.')]),
      S.exp('Pengalaman', [exp('2024', 'Pendamping delegasi', 'Kantor hubungan internasional kampus', ['Mendampingi 3 delegasi universitas dari Timur Tengah sebagai juru bahasa.'])]),
      S.cred('Sertifikasi', [cred('TOAFL', 'Pusat bahasa kampus', 2024)]),
    ],
  }),

  T('bahasa-korea', K, 'Bahasa & Kebudayaan Korea', 'studio-hitam', 'Hangeul', 'Bahasa, penerjemahan, dan proyek budaya Korea–Indonesia.', {
    person: person('Shafira Nur Aini, S.Hum.', 'Penerjemah dan koordinator program budaya', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk penerjemah atau staf perusahaan Korea' },
      'Saya belajar bahasa Korea karena drama, lalu bertahan karena linguistiknya. Pengalaman saya di subtitle, penerjemahan dokumen kerja, dan mengatur festival budaya tahunan kampus.'),
    sections: [
      S.works('Karya & proyek', [
        { title: 'Subtitle film pendek independen', year: 2024, medium: 'Penerjemahan KR → ID', place: 'Festival film Asia (relawan)', role: 'Penerjemah' },
        { title: 'Festival budaya Korea kampus', year: 2024, medium: 'Acara 2 hari, 3.000 pengunjung', place: 'Yogyakarta', role: 'Ketua panitia' },
        { title: 'Glosarium istilah pabrik garmen', year: 2023, medium: 'Dokumen KR–ID, 600 entri', place: 'Magang', role: 'Penyusun' },
      ]),
      S.exp('Pengalaman', [exp('Jul–Sep 2023', 'Penerjemah magang', 'Pabrik garmen milik perusahaan Korea, Jawa Tengah', ['Penerjemahan instruksi kerja dan juru bahasa rapat mingguan.'])]),
      S.cred('Sertifikasi', [cred('TOPIK II level 5', 'Lembaga resmi ujian bahasa Korea', 2024)]),
      S.skills('Keahlian', { Bahasa: ['Korea (TOPIK 5)', 'Inggris', 'Indonesia'], Lain: ['Subtitle (Aegisub)', 'Manajemen acara'] }),
    ],
  }),

  T('linguistik', K, 'Linguistik', 'akademik-klasik', 'Fonem', 'Riset bahasa, korpus, dan dokumentasi bahasa daerah.', {
    person: person('Maria Goreti Bunga, S.S.', 'Linguis, minat dokumentasi bahasa daerah', { univ: 'Universitas Udayana', year: 'Lulus 2025', loc: 'Denpasar', status: 'Melanjutkan studi atau asisten peneliti bahasa' },
      'Saya merekam dan menulis tata bunyi bahasa daerah dari Flores bersama penutur yang sudah berusia lanjut. Penelitian saya bertujuan membantu sekolah lokal punya bahan ajar bahasa ibu.'),
    highlights: hl(['18 jam', 'rekaman tuturan'], ['1.200', 'entri daftar kata'], ['9', 'penutur narasumber'], ['ELAN & Praat', 'alat']),
    sections: [
      S.proj('Penelitian', [
        proj('Sistem fonologi bahasa Lio dialek pesisir', '2024', 'Skripsi', 'Perekaman daftar kata Swadesh dan cerita rakyat, transkripsi fonetis, analisis pasangan minimal.', 'Inventaris 23 konsonan dan 5 vokal; bahan diserahkan ke sekolah dasar setempat.', { specs: [['Alat', 'Praat, ELAN, FLEx'], ['Arsip', 'Disimpan dengan persetujuan penutur']] }),
      ]),
      S.table('Contoh pasangan minimal', ['Kata', 'Transkripsi', 'Arti'], [
        ['ana', '[ana]', 'anak'],
        ['ama', '[ama]', 'ayah'],
        ['ata', '[ata]', 'orang'],
      ], { note: 'Contoh diambil dari data lapangan dan telah dicek ulang dengan penutur.' }),
      S.pub('Publikasi', [pub('Bunga MG. Catatan awal fonologi bahasa Lio dialek pesisir.', 'Prosiding seminar linguistik nasional', 2025)]),
    ],
  }),

  T('sejarah', K, 'Ilmu Sejarah / Pendidikan Sejarah', 'editorial-hijau', 'Arsip', 'Riset arsip, sejarah lisan, dan tulisan sejarah publik.', {
    person: person('Galih Wiratama, S.Hum.', 'Sejarawan muda', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk arsiparis, museum, atau riset sejarah' },
      'Saya mencari sejarah di surat kabar lama, arsip kota, dan ingatan orang tua. Skripsi saya menulis sejarah trem kota Semarang dari sudut pandang penumpang, bukan perusahaan.'),
    highlights: hl(['320', 'artikel surat kabar lama dibaca'], ['11', 'wawancara sejarah lisan'], ['3', 'pameran museum dibantu'], ['Belanda', 'membaca dasar']),
    sections: [
      S.proj('Penelitian', [
        proj('Trem dan penumpangnya di Semarang, 1910–1940', '2024', 'Skripsi', 'Arsip surat kabar, laporan dewan kota, dan foto lama untuk merekonstruksi pengalaman penumpang.', 'Menunjukkan bagaimana tarif dan kelas gerbong mencerminkan batas sosial kota kolonial.'),
        proj('Sejarah lisan kampung pecinan', '2023', 'Pewawancara', 'Wawancara 11 warga lanjut usia tentang perayaan dan pasar.', 'Transkrip diserahkan ke arsip komunitas.'),
      ]),
      S.exp('Pengalaman', [exp('2024', 'Pemandu & kurator magang', 'Museum kota', ['Menyusun teks label dan alur pameran foto kota lama.'])]),
      S.skills('Keahlian', { Riset: ['Kritik sumber', 'Sejarah lisan', 'Paleografi dasar'], Bahasa: ['Belanda (membaca dasar)', 'Jawa'] }),
    ],
  }),

  T('arkeologi', K, 'Arkeologi', 'lapangan-tanah', 'Ekskavasi', 'Ekskavasi, analisis temuan, dan pelestarian cagar budaya.', {
    person: person('Andi Rezky Pratama, S.Hum.', 'Arkeolog lapangan', { univ: 'Universitas Hasanuddin', year: 'Lulus 2025', loc: 'Makassar', status: 'Terbuka untuk balai pelestarian atau riset arkeologi' },
      'Saya menghabiskan dua musim ekskavasi di situs gua karst Maros-Pangkep. Saya terbiasa dengan kotak gali, ayakan, dan pencatatan yang rapi, karena setiap lapisan tanah hanya bisa digali sekali.'),
    highlights: hl(['2', 'musim ekskavasi'], ['1.460', 'temuan dikatalogkan'], ['4', 'kotak gali dicatat'], ['Fotogrametri', 'dokumentasi 3D']),
    sections: [
      S.exp('Kerja lapangan', [
        exp('2024', 'Anggota tim ekskavasi', 'Penelitian situs gua karst, Maros', ['Penggalian spit 10 cm, pengayakan, dan pencatatan konteks temuan.']),
        exp('2023', 'Survei permukaan', 'Kawasan karst Pangkep', ['Plotting 12 gua hunian baru dengan GPS dan dokumentasi foto.']),
      ]),
      S.table('Katalog temuan (kotak U2)', ['Spit', 'Alat batu', 'Fragmen tulang', 'Tembikar'], [
        ['1–3', '48', '112', '36'],
        ['4–6', '131', '204', '9'],
        ['7–9', '86', '97', '—'],
      ]),
      S.proj('Penelitian', [proj('Teknologi alat batu serpih dari gua hunian', '2024', 'Skripsi', 'Analisis atribut 420 artefak batu: bahan, teknik pangkas, dan jejak pakai.', 'Kontinuitas teknologi serpih dengan perubahan bahan baku di lapisan atas.')]),
    ],
  }),

  T('filsafat', K, 'Filsafat', 'akademik-klasik', 'Argumen', 'Tulisan, kajian, dan diskusi filsafat dengan argumen yang jelas.', {
    person: person('Stefanus Adi Nugroho, S.Fil.', 'Penulis dan peneliti filsafat', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk riset, penulisan, atau etika teknologi' },
      'Saya tertarik pada etika teknologi: siapa yang bertanggung jawab ketika keputusan diambil oleh sistem otomatis? Saya menulis untuk pembaca umum tanpa menyederhanakan argumennya.'),
    highlights: hl(['3,81', 'IPK'], ['12', 'esai terbit'], ['2', 'tahun moderator diskusi'], ['Jerman', 'membaca dasar']),
    sections: [
      S.text('Minat kajian', ['Etika teknologi dan tanggung jawab moral, filsafat bahasa sehari-hari, dan pemikiran etika dari tradisi Nusantara.']),
      S.pub('Tulisan', [
        pub('Nugroho SA. Celah tanggung jawab dalam keputusan algoritmik: kritik atas model akuntabilitas.', 'Skripsi', 2025),
        pub('Nugroho SA. Apakah aplikasi bisa bersalah?', 'Esai, jurnal filsafat populer daring', 2024),
        pub('Nugroho SA. Membaca ulang etika sopan santun dalam ruang digital.', 'Esai, majalah kampus', 2023),
      ]),
      S.exp('Pengalaman', [exp('2023–2025', 'Moderator', 'Forum diskusi filsafat mingguan', ['Menyusun bahan bacaan dan memandu 60 sesi diskusi terbuka.'])]),
    ],
  }),

  T('ilmu-perpustakaan', K, 'Ilmu Perpustakaan & Informasi', 'swiss-hijau', 'Katalog', 'Pengolahan koleksi, layanan informasi, dan digitalisasi.', {
    person: person('Rahmi Fitria, S.IP.', 'Pustakawan', { univ: 'Universitas Padjadjaran', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk pustakawan atau pengelola arsip digital' },
      'Saya ingin perpustakaan sekolah dan desa sama mudahnya ditelusuri seperti toko daring. Pengalaman saya di pengolahan koleksi dengan SLiMS dan digitalisasi arsip lembaga.'),
    highlights: hl(['3.400', 'judul dikatalogkan'], ['2.100', 'halaman arsip didigitalkan'], ['SLiMS', 'sistem otomasi'], ['+58%', 'peminjaman setelah penataan']),
    sections: [
      S.proj('Proyek', [
        proj('Otomasi perpustakaan SMA', '2024', 'Magang', 'Katalogisasi dengan DDC dan RDA, migrasi data ke SLiMS, dan pelatihan petugas.', 'Peminjaman naik 58% dalam satu semester setelah OPAC dibuka.', { specs: [['Standar', 'DDC 23, RDA, MARC'], ['Sistem', 'SLiMS']] }),
        proj('Digitalisasi arsip foto kampus', '2023', 'Anggota tim', 'Pemindaian, metadata Dublin Core, dan unggah ke repositori.', '2.100 halaman dan foto dapat diakses daring.'),
      ]),
      S.skills('Keahlian', { Pengolahan: ['Katalogisasi', 'Klasifikasi DDC', 'Metadata'], Sistem: ['SLiMS', 'DSpace', 'Omeka'] }),
    ],
  }),

  T('sastra-daerah', K, 'Sastra Daerah (Jawa, Sunda, Bali)', 'editorial-krem', 'Aksara', 'Kajian naskah, alih aksara, dan pelestarian bahasa daerah.', {
    person: person('Rara Ayu Pangestuti, S.S.', 'Peneliti naskah dan bahasa Jawa', { univ: 'Universitas Sebelas Maret', year: 'Lulus 2025', loc: 'Surakarta', status: 'Terbuka untuk museum, perpustakaan naskah, atau pengajar bahasa Jawa' },
      'Saya belajar membaca aksara Jawa dari naskah-naskah koleksi perpustakaan keraton dan museum, di bawah bimbingan dosen dan abdi dalem pengelola naskah. Pekerjaan saya adalah membuat isi naskah dapat dibaca lagi tanpa mengubah maknanya.'),
    highlights: hl(['3', 'naskah dialihaksarakan'], ['146', 'halaman suntingan teks'], ['Aksara Jawa', 'membaca & menulis'], ['24', 'siswa kelas aksara']),
    sections: [
      S.proj('Kajian naskah', [
        proj('Suntingan teks dan terjemahan serat piwulang', '2024', 'Skripsi', 'Inventarisasi naskah, perbandingan varian, alih aksara, suntingan, dan terjemahan ke bahasa Indonesia dengan izin pengelola koleksi.', 'Teks suntingan 146 halaman dengan aparatus kritik.', { specs: [['Metode', 'Filologi, edisi standar'], ['Bahasa', 'Jawa Baru']] }),
      ]),
      S.exp('Pengalaman', [
        exp('2023–2024', 'Pengajar kelas aksara Jawa', 'Komunitas budaya, Surakarta', ['Mengajar 24 siswa SMP membaca dan menulis aksara Jawa setiap Sabtu.']),
        exp('2024', 'Magang digitalisasi naskah', 'Perpustakaan naskah', ['Pemotretan naskah dan penyusunan metadata katalog.']),
      ]),
      S.text('Catatan', ['Naskah yang saya kaji adalah milik lembaga dan masyarakat pemiliknya. Pengutipan dan pemotretan dilakukan sesuai izin dan aturan pengelola koleksi.']),
    ],
  }),
];
