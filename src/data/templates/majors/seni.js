import { T, person, exp, cred, S } from './_helpers.js';

const K = 'seni';

export default [
  T('dkv', K, 'Desain Komunikasi Visual', 'studio-merah', 'Poster', 'Galeri karya branding, poster, dan kampanye visual.', {
    person: person('Arka Mahendra, S.Ds.', 'Desainer grafis, branding dan tipografi', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk studio desain atau in-house' },
      'Saya merancang identitas yang tetap terbaca di spanduk jalan dan di ikon aplikasi. Proses saya dimulai dari riset di lapangan, lalu sketsa tangan, baru kemudian layar.'),
    sections: [
      S.works('Karya pilihan', [
        { title: 'Identitas pasar tradisional Cihapit', year: 2024, medium: 'Branding, papan arah, kemasan', place: 'Tugas akhir', note: 'Logo, sistem warna per los, dan papan arah untuk 120 kios. Diuji dengan pedagang dan pengunjung lansia.', role: 'Desainer' },
        { title: 'Poster festival film pendek', year: 2024, medium: 'Poster, motion 10 detik', place: 'Festival kampus', note: 'Seri 5 poster tipografis dari potongan pita film.', role: 'Desainer' },
        { title: 'Kemasan kopi petani Garut', year: 2023, medium: 'Kemasan, ilustrasi', place: 'Klien lepas', note: 'Penjualan daring naik setelah kemasan baru.', role: 'Desainer & ilustrator' },
        { title: 'Huruf "Braga Display"', year: 2023, medium: 'Desain huruf, 248 glif', place: 'Proyek pribadi', note: 'Terinspirasi dari papan nama toko lama.', role: 'Perancang huruf' },
      ]),
      S.skills('Alat', { Desain: ['Illustrator', 'InDesign', 'Figma', 'Glyphs'], Gerak: ['After Effects'], Cetak: ['Sablon', 'Risograf'] }),
      S.exp('Pengalaman', [exp('Jul–Des 2024', 'Desainer magang', 'Studio branding, Bandung', ['Terlibat di 4 proyek identitas; menyusun panduan merek 60 halaman.'])]),
    ],
  }),

  T('desain-produk', K, 'Desain Produk', 'studio-hijau', 'Prototipe', 'Proses desain produk dari riset sampai prototipe.', {
    person: person('Bella Anastasia, S.Ds.', 'Desainer produk', { univ: 'Institut Teknologi Sepuluh Nopember', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk desainer produk furnitur atau alat rumah tangga' },
      'Saya merancang benda yang dipakai setiap hari, jadi saya mengujinya di rumah orang sungguhan. Proyek terbaik saya adalah kursi rotan lipat yang bisa dirakit tanpa alat.'),
    sections: [
      S.works('Proyek', [
        { title: 'Kursi rotan lipat "Teras"', year: 2024, medium: 'Rotan, baja ringan', place: 'Tugas akhir', note: 'Dirakit tanpa alat dalam 3 menit; dikembangkan bersama perajin rotan di Gresik.', role: 'Desainer' },
        { title: 'Alat bantu makan untuk lansia', year: 2023, medium: 'Prototipe cetak 3D, silikon', place: 'Studio desain inklusif', note: 'Diuji 12 lansia di panti werdha.', role: 'Desainer' },
        { title: 'Lampu meja anyaman bambu', year: 2023, medium: 'Bambu, LED', place: 'Pameran kriya kampus', note: 'Diproduksi terbatas 40 unit.', role: 'Desainer' },
      ]),
      S.skills('Alat', { Desain: ['Fusion 360', 'KeyShot', 'Sketsa tangan'], Bengkel: ['Cetak 3D', 'Kerja kayu', 'Rotan'] }),
    ],
  }),

  T('desain-interior', K, 'Desain Interior', 'studio-terakota', 'Ruang', 'Proyek interior dengan konsep, denah, dan material.', {
    person: person('Clara Wibisono, S.Ds.', 'Desainer interior', { univ: 'Universitas Kristen Petra', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk biro interior' },
      'Saya merancang ruang yang terasa tenang tanpa harus mahal. Material lokal, cahaya alami, dan furnitur yang bisa diperbaiki menjadi titik awal setiap proyek saya.'),
    sections: [
      S.works('Proyek', [
        { title: 'Kafe di rumah kolonial', year: 2024, medium: 'Konsep, denah, detail, RAB', place: 'Tugas akhir, Surabaya', note: 'Mempertahankan ubin dan kusen asli; furnitur dari kayu bekas bongkaran.', role: 'Desainer' },
        { title: 'Klinik gigi anak', year: 2023, medium: 'Konsep warna, wayfinding', place: 'Studio 6', note: 'Ruang tunggu dengan dinding gambar yang bisa dihapus.', role: 'Desainer' },
        { title: 'Apartemen studio 24 m²', year: 2023, medium: 'Furnitur multifungsi', place: 'Klien lepas', note: 'Tempat tidur lipat dan meja kerja dalam satu modul.', role: 'Desainer' },
      ]),
      S.skills('Alat', { Desain: ['SketchUp', 'AutoCAD', 'Enscape'], Teknis: ['Detail furnitur', 'RAB interior', 'Pencahayaan'] }),
      S.exp('Pengalaman', [exp('2024', 'Drafter magang', 'Biro interior, Surabaya', ['Gambar kerja furnitur custom untuk 3 rumah tinggal.'])]),
    ],
  }),

  T('seni-rupa', K, 'Seni Rupa Murni', 'studio-hitam', 'Pameran', 'Karya, pameran, dan pernyataan seniman.', {
    person: person('Bintang Hadiwijaya, S.Sn.', 'Perupa', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Berkarya dan terbuka untuk residensi' },
      'Saya melukis dari foto-foto keluarga yang tertinggal di pasar loak. Wajah-wajah tanpa nama itu saya lukis ulang sebagai pertanyaan tentang ingatan siapa yang layak disimpan.'),
    sections: [
      S.works('Karya', [
        { title: 'Album yang Dijual Kiloan #1–#6', year: 2024, medium: 'Cat minyak di atas kanvas, 6 panel 80×100 cm', place: 'Pameran tugas akhir', note: 'Seri berdasarkan foto keluarga dari pasar loak.' },
        { title: 'Ruang Tamu', year: 2024, medium: 'Instalasi, kursi bekas dan proyeksi', place: 'Pameran bersama, Yogyakarta' },
        { title: 'Sore di Beringharjo', year: 2023, medium: 'Cat air, 30×40 cm', place: 'Koleksi pribadi' },
      ]),
      S.table('Pameran', ['Tahun', 'Judul', 'Tempat'], [
        ['2025', 'Album (tugas akhir)', 'Galeri kampus'],
        ['2024', 'Yang Tersisa', 'Ruang seni independen, Yogyakarta'],
        ['2023', 'Pameran angkatan', 'Gedung pameran kampus'],
      ]),
      S.text('Pernyataan', ['Saya tertarik pada benda yang kehilangan pemiliknya. Lukisan bagi saya adalah cara memberi waktu lebih lama pada wajah yang hampir hilang.']),
    ],
  }),

  T('seni-musik', K, 'Seni Musik', 'panggung-emas', 'Resital', 'Repertoar, penampilan, dan pengalaman mengajar musik.', {
    person: person('Daniel Christopher Lumban Tobing, S.Sn.', 'Pianis dan pengajar musik', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk pengajar, pengiring, atau ansambel' },
      'Saya bermain piano klasik dan mengiringi paduan suara gereja sejak SMP. Resital akhir saya menggabungkan karya Eropa dengan aransemen lagu daerah Batak untuk piano tunggal.'),
    sections: [
      S.works('Repertoar resital akhir', [
        { title: 'Sonata in C minor, Op. 13', year: 2025, medium: 'L. van Beethoven', place: 'Resital tugas akhir' },
        { title: 'Ballade No. 1 in G minor, Op. 23', year: 2025, medium: 'F. Chopin', place: 'Resital tugas akhir' },
        { title: 'Aransemen "Butet" untuk piano', year: 2025, medium: 'Lagu daerah Batak, aransemen sendiri', place: 'Resital tugas akhir' },
      ]),
      S.table('Penampilan', ['Tahun', 'Acara', 'Peran'], [
        ['2024', 'Konser paduan suara kampus', 'Pengiring'],
        ['2024', 'Festival musik kamar', 'Pianis trio'],
        ['2023', 'Kompetisi piano tingkat nasional', 'Finalis'],
      ]),
      S.exp('Mengajar', [exp('2022–sekarang', 'Guru piano', 'Sekolah musik, Yogyakarta', ['Mengajar 18 murid usia 7–40 tahun; 6 murid lulus ujian piano bertingkat.'])]),
    ],
  }),

  T('seni-tari', K, 'Seni Tari', 'panggung-merah', 'Gerak', 'Karya koreografi, pementasan, dan pelatihan tari.', {
    person: person('Ni Putu Sinta Dewi, S.Sn.', 'Penari dan koreografer', { univ: 'Institut Seni Indonesia Denpasar', year: 'Lulus 2025', loc: 'Denpasar', status: 'Terbuka untuk pementasan, sanggar, atau pengajar' },
      'Saya belajar tari Bali sejak usia enam tahun di sanggar keluarga dan menghormati pakem yang diajarkan guru-guru saya. Karya koreografi saya berangkat dari gerak tradisi untuk bercerita tentang perempuan pekerja pasar pagi.'),
    sections: [
      S.works('Karya & pementasan', [
        { title: 'Peken Semeng (Pasar Pagi)', year: 2025, medium: 'Koreografi kelompok, 5 penari, 14 menit', place: 'Ujian tugas akhir', note: 'Dikembangkan dari gerak tari tradisi Bali dengan bimbingan dosen dan guru sanggar.', role: 'Koreografer' },
        { title: 'Pementasan tari tradisi', year: 2024, medium: 'Penari', place: 'Pesta seni daerah', role: 'Penari' },
        { title: 'Pertunjukan kolaborasi musik–tari', year: 2023, medium: 'Penari', place: 'Festival kampus', role: 'Penari' },
      ]),
      S.exp('Mengajar', [exp('2020–sekarang', 'Pelatih', 'Sanggar tari keluarga', ['Melatih 30 anak tari dasar setiap minggu.'])]),
      S.text('Catatan', ['Tari tradisi yang saya bawakan adalah warisan yang saya pelajari dari guru, bukan ciptaan saya. Karya koreografi pribadi saya sebutkan sumber geraknya dengan jelas.']),
    ],
  }),

  T('seni-teater', K, 'Seni Teater / Seni Peran', 'panggung-biru', 'Naskah', 'Peran, penyutradaraan, dan produksi pementasan.', {
    person: person('Rangga Aditama, S.Sn.', 'Aktor dan sutradara teater', { univ: 'Institut Seni Budaya Indonesia Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk aktor, sutradara, atau fasilitator teater' },
      'Saya bermain di panggung kecil yang penontonnya duduk satu meter dari aktor. Di sana tidak ada tempat bersembunyi, dan itu yang saya cintai dari teater.'),
    sections: [
      S.works('Produksi', [
        { title: 'Pinangan (adaptasi)', year: 2025, medium: 'Sutradara, 6 pertunjukan', place: 'Ujian tugas akhir', role: 'Sutradara' },
        { title: 'Orang-orang di Tikungan Jalan', year: 2024, medium: 'Aktor, peran utama', place: 'Gedung kesenian, Bandung', role: 'Aktor' },
        { title: 'Teater forum untuk remaja', year: 2023, medium: 'Fasilitator', place: 'Sekolah mitra', role: 'Fasilitator' },
      ]),
      S.exp('Pengalaman', [exp('2022–2025', 'Anggota', 'Kelompok teater kampus', ['Terlibat di 9 produksi sebagai aktor, penata panggung, dan sutradara.'])]),
      S.skills('Kemampuan', { Panggung: ['Seni peran', 'Penyutradaraan', 'Olah tubuh & vokal'], Produksi: ['Manajemen panggung', 'Penata cahaya dasar'] }),
    ],
  }),

  T('film-televisi', K, 'Film & Televisi', 'editorial-malam', 'Kredit', 'Film, kredit produksi, dan pemutaran festival.', {
    person: person('Satria Wibowo, S.Sn.', 'Sutradara dan penulis skenario', { univ: 'Institut Kesenian Jakarta', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk produksi film atau serial' },
      'Saya menulis dan menyutradarai film pendek tentang keluarga kelas pekerja di pinggir Jakarta. Film tugas akhir saya diputar di empat festival dan didiskusikan di ruang kelas sekolah film.'),
    sections: [
      S.works('Filmografi', [
        { title: 'Pulang Sebelum Magrib', year: 2025, medium: 'Fiksi, 18 menit', place: 'Diputar di 4 festival film pendek', note: 'Seorang ibu ojek daring yang berusaha pulang tepat waktu.', role: 'Sutradara & penulis' },
        { title: 'Kontrakan', year: 2024, medium: 'Fiksi, 12 menit', place: 'Festival film kampus', role: 'Penulis skenario' },
        { title: 'Tukang Jahit Terakhir', year: 2023, medium: 'Dokumenter, 9 menit', place: 'Kompetisi dokumenter pelajar', role: 'Sutradara' },
      ]),
      S.table('Kredit lain', ['Tahun', 'Produksi', 'Posisi'], [
        ['2024', 'Film panjang independen', 'Asisten sutradara 2'],
        ['2024', 'Iklan layanan masyarakat', 'Script continuity'],
      ]),
      S.skills('Kemampuan', { Kreatif: ['Penulisan skenario', 'Penyutradaraan', 'Casting'], Teknis: ['DaVinci Resolve', 'Breakdown & jadwal'] }),
    ],
  }),

  T('fotografi', K, 'Fotografi', 'studio-hitam', 'Bingkai', 'Seri foto, penugasan, dan publikasi.', {
    person: person('Raka Pradipta, S.Sn.', 'Fotografer dokumenter', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk penugasan editorial atau dokumentasi' },
      'Saya memotret pekerjaan yang dilakukan sebelum matahari terbit: tukang roti, pengangkut sayur, petugas kebersihan. Setiap foto diambil dengan izin dan saya kembalikan cetakannya kepada mereka.'),
    sections: [
      S.works('Seri foto', [
        { title: 'Pukul Tiga Pagi', year: 2024, medium: 'Seri 24 foto, cetak arsip', place: 'Pameran tugas akhir', note: 'Pekerja malam di pasar dan stasiun.', role: 'Fotografer' },
        { title: 'Kampung yang Digusur', year: 2023, medium: 'Esai foto', place: 'Media daring nasional (kontributor)', role: 'Fotografer' },
        { title: 'Potret wisudawan disabilitas', year: 2023, medium: 'Seri potret', place: 'Unit layanan disabilitas kampus', role: 'Fotografer' },
      ]),
      S.skills('Alat', { Kamera: ['Full frame', 'Medium format film'], Pasca: ['Lightroom', 'Photoshop', 'Kamar gelap'] }),
      S.exp('Pengalaman', [exp('2023–2024', 'Kontributor', 'Media daring', ['14 esai foto terbit.'])]),
    ],
  }),

  T('animasi', K, 'Animasi', 'studio-biru', 'Frame', 'Film animasi, desain karakter, dan showreel.', {
    person: person('Nadya Kartika Sari, S.Ds.', 'Animator 2D dan desainer karakter', { univ: 'Universitas Bina Nusantara', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk studio animasi' },
      'Saya menganimasikan gerak kecil yang membuat karakter terasa hidup: napas, kedipan, ragu sebelum bicara. Film tugas akhir saya bercerita tentang anak yang menunggu ayahnya pulang melaut.'),
    sections: [
      S.works('Karya', [
        { title: 'Menunggu Angin Barat', year: 2025, medium: 'Animasi 2D, 6 menit', place: 'Tugas akhir, diputar di festival animasi', note: '2.800 frame digambar tangan secara digital.', role: 'Sutradara & animator' },
        { title: 'Desain karakter gim edukasi', year: 2024, medium: '12 karakter, turnaround & ekspresi', place: 'Magang studio gim', role: 'Desainer karakter' },
        { title: 'Showreel 2025', year: 2025, medium: '1 menit 20 detik', place: 'Daring', role: 'Animator' },
      ]),
      S.skills('Alat', { Animasi: ['Toon Boom Harmony', 'Clip Studio', 'After Effects'], Desain: ['Photoshop', 'Storyboard'] }),
    ],
  }),

  T('kriya', K, 'Kriya (Tekstil, Keramik, Kayu, Logam)', 'studio-terakota', 'Tangan', 'Karya kriya, proses, dan kolaborasi dengan perajin.', {
    person: person('Kartika Ayuningtyas, S.Sn.', 'Perajin keramik', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Bantul', status: 'Berkarya dan terbuka untuk kolaborasi produksi' },
      'Saya bekerja dengan tanah liat dari Kasongan dan belajar teknik putar dari perajin di sana. Karya saya adalah peralatan makan sehari-hari yang kuat, bisa masuk mesin cuci piring, dan tetap terasa dibuat tangan.'),
    sections: [
      S.works('Karya', [
        { title: 'Set makan "Sawah"', year: 2024, medium: 'Stoneware, glasir abu sekam', place: 'Tugas akhir', note: 'Glasir dibuat dari abu sekam padi; dibakar 1.250 °C.', role: 'Perajin' },
        { title: 'Kolaborasi dengan perajin Kasongan', year: 2023, medium: 'Gerabah terakota', place: 'Bantul', note: 'Dipasarkan bersama, nama perajin tercantum di setiap produk.', role: 'Desainer' },
        { title: 'Ubin hias tangan', year: 2023, medium: 'Keramik', place: 'Pesanan kafe', role: 'Perajin' },
      ]),
      S.skills('Keahlian', { Teknik: ['Putar', 'Cetak tekan', 'Glasir'], Produksi: ['Tungku gas', 'Kontrol mutu', 'Pengemasan'] }),
    ],
  }),

  T('desain-mode', K, 'Desain Mode / Tata Busana', 'editorial-krem', 'Koleksi', 'Koleksi busana, proses, dan pengalaman produksi.', {
    person: person('Annisa Kamila Putri, S.Ds.', 'Desainer busana', { univ: 'Universitas Negeri Jakarta', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk desainer atau pattern maker' },
      'Koleksi tugas akhir saya memakai lurik dari penenun Klaten dengan potongan busana kerja modern. Saya bekerja langsung dengan penenun dan mencantumkan asal kainnya di setiap label.'),
    sections: [
      S.works('Koleksi & proyek', [
        { title: 'Koleksi "Lurik Kantor"', year: 2025, medium: '8 tampilan, lurik tenun tangan', place: 'Peragaan busana tugas akhir', note: 'Kain dibeli langsung dari kelompok penenun dengan harga yang disepakati bersama.', role: 'Desainer' },
        { title: 'Pola dasar busana inklusif', year: 2024, medium: 'Pola, pengguna kursi roda', place: 'Studio busana adaptif', role: 'Pattern maker' },
        { title: 'Produksi seragam UMKM', year: 2023, medium: '200 potong', place: 'Klien lepas', role: 'Desainer & pengawas produksi' },
      ]),
      S.skills('Keahlian', { Teknis: ['Pola', 'Draping', 'Menjahit'], Digital: ['CLO 3D', 'Illustrator'] }),
      S.exp('Pengalaman', [exp('2024', 'Asisten desainer', 'Label busana lokal, Jakarta', ['Penyusunan tech pack dan fitting 2 koleksi musiman.'])]),
    ],
  }),

  T('etnomusikologi', K, 'Etnomusikologi / Karawitan', 'panggung-emas', 'Gending', 'Riset musik tradisi, pertunjukan, dan dokumentasi.', {
    person: person('Yohanes Kristianto Tarigan, S.Sn.', 'Etnomusikolog dan pemain musik tradisi', { univ: 'Universitas Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk riset budaya, arsip, atau pengajar' },
      'Saya mendokumentasikan musik gendang Karo bersama para pemusik senior yang menjadi guru saya. Rekaman dan transkripsi saya serahkan kembali kepada keluarga pemusik dan sanggar setempat.'),
    sections: [
      S.works('Penelitian & pertunjukan', [
        { title: 'Dokumentasi gendang lima sendalanen', year: 2024, medium: 'Rekaman 14 jam, transkripsi', place: 'Skripsi', note: 'Dikerjakan dengan izin dan pendampingan para pemusik; arsip diserahkan kepada sanggar.', role: 'Peneliti' },
        { title: 'Pertunjukan musik tradisi', year: 2024, medium: 'Pemain', place: 'Festival budaya daerah', role: 'Pemain' },
        { title: 'Lokakarya musik tradisi untuk pelajar', year: 2023, medium: 'Fasilitator', place: 'Sekolah mitra', role: 'Fasilitator' },
      ]),
      S.text('Etika dokumentasi', ['Musik yang saya teliti adalah milik masyarakat pendukungnya. Nama pemusik dicantumkan sebagai narasumber, dan rekaman tidak digunakan secara komersial tanpa persetujuan mereka.']),
      S.cred('Pelatihan', [cred('Pengarsipan audio-visual', 'Lembaga arsip budaya', 2024)]),
    ],
  }),
];

