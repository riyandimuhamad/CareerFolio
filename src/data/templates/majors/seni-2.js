import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'seni';

export default [
  T('desain-interaksi', K, 'Desain Interaksi / UI-UX', 'swiss-ungu', 'Alur', 'Riset pengguna, prototipe, dan uji kegunaan.', {
    person: person('Nadia Puspa Kirana, S.Ds.', 'Product designer', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk product designer junior' },
      'Saya mendesain dari percakapan dengan pengguna, bukan dari tren Dribbble. Studi kasus terbaik saya justru menghapus tiga layar dari alur pendaftaran klinik.'),
    highlights: hl(['−3', 'layar dari alur pendaftaran'], ['18', 'sesi uji kegunaan'], ['93%', 'tugas berhasil (dari 71%)'], ['Figma', 'prototipe']),
    sections: [
      S.proj('Studi kasus', [
        proj('Pendaftaran antrean klinik untuk pasien lansia', '2024', 'Product designer (magang)', 'Wawancara 12 pasien dan keluarga, pemetaan alur, prototipe, dan 18 sesi uji kegunaan di ruang tunggu.', 'Keberhasilan tugas naik dari 71% ke 93%; waktu daftar turun dari 4 ke 2 menit.', { tags: ['Riset pengguna', 'Prototipe', 'Aksesibilitas'] }),
        proj('Sistem komponen aplikasi koperasi', '2024', 'Desainer', '62 komponen dengan dokumentasi status dan kontras warna.', 'Waktu desain fitur baru tim berkurang kira-kira separuh.'),
      ]),
      S.skills('Keahlian', { Riset: ['Wawancara', 'Uji kegunaan', 'Card sorting'], Desain: ['Figma', 'Design system', 'Prototipe interaktif'] }),
    ],
  }),

  T('desain-game', K, 'Desain Game', 'terminal-biru', 'Level 1', 'Desain mekanik, level, dan uji bermain.', {
    person: person('Dimas Arya Wicaksana, S.Ds.', 'Game designer', { univ: 'Universitas Multimedia Nusantara', year: 'Lulus 2025', loc: 'Tangerang', status: 'Terbuka untuk game designer atau level designer' },
      'Saya mendesain permainan dengan kertas dan dadu dulu, baru dibuat di mesin game. Setiap aturan harus lolos uji main dengan orang yang belum pernah melihatnya.'),
    sections: [
      S.works('Game', [
        { title: 'Pasar Malam', year: 2025, medium: 'Game manajemen 2D, PC', place: 'Tugas akhir; dirilis di itch.io', note: 'Pemain mengelola lapak di pasar malam; 3.200 unduhan.', role: 'Game & level designer' },
        { title: 'Arus', year: 2024, medium: 'Game puzzle mobile', place: 'Game jam 48 jam', note: 'Juara favorit juri.', role: 'Desainer mekanik' },
        { title: 'Kartu Rantai Pangan', year: 2023, medium: 'Board game edukasi', place: 'Kerja sama dengan guru SD', role: 'Desainer' },
      ]),
      S.table('Catatan uji main "Pasar Malam"', ['Putaran', 'Penguji', 'Temuan utama'], [
        ['1', '8', 'Tutorial terlalu panjang'],
        ['2', '12', 'Harga bahan tidak terbaca'],
        ['3', '20', 'Kesulitan hari ke-5 melonjak'],
      ], { note: 'Data uji main fiktif untuk contoh portofolio.' }),
    ],
  }),

  T('ilustrasi', K, 'Ilustrasi', 'studio-kuning', 'Gambar', 'Ilustrasi buku, editorial, dan karakter.', {
    person: person('Putri Andini Rahayu, S.Ds.', 'Ilustrator', { univ: 'Institut Kesenian Jakarta', year: 'Lulus 2025', loc: 'Depok', status: 'Menerima proyek buku anak dan editorial' },
      'Saya menggambar untuk buku anak dan artikel majalah. Saya senang ketika gambar bisa menjelaskan sesuatu yang sulit dikatakan dengan kata-kata.'),
    sections: [
      S.works('Karya', [
        { title: 'Buku cerita anak "Kapal Kertas Laras"', year: 2024, medium: '24 ilustrasi, cat air digital', place: 'Penerbit buku anak', role: 'Ilustrator' },
        { title: 'Ilustrasi editorial isu kesehatan mental', year: 2024, medium: '6 ilustrasi', place: 'Majalah daring', role: 'Ilustrator' },
        { title: 'Karakter maskot festival literasi', year: 2023, medium: 'Desain karakter & 12 pose', place: 'Festival literasi kota', role: 'Desainer karakter' },
        { title: 'Zine "Pasar Pagi"', year: 2023, medium: 'Zine 20 halaman, risograf', place: 'Pameran zine mahasiswa', role: 'Penulis & ilustrator' },
      ]),
      S.skills('Alat', { Digital: ['Procreate', 'Clip Studio Paint'], Manual: ['Cat air', 'Gouache', 'Risograf'] }),
    ],
  }),

  T('produksi-musik', K, 'Produksi Musik & Tata Suara', 'panggung-hijau', 'Rekaman', 'Rekaman, mixing, dan tata suara pertunjukan.', {
    person: person('Rangga Saputra Utama, S.Sn.', 'Audio engineer', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk studio rekaman atau sound engineer panggung' },
      'Saya merekam band indie di studio kecil dan menata suara pertunjukan gamelan di pendapa. Dua dunia itu mengajarkan bahwa telinga lebih penting daripada alat.'),
    sections: [
      S.works('Karya', [
        { title: 'EP "Gerimis di Kotabaru"', year: 2024, medium: '5 lagu, rekaman & mixing', place: 'Band indie, rilis digital', role: 'Recording & mixing engineer' },
        { title: 'Pementasan karawitan di pendapa', year: 2024, medium: 'Tata suara 24 kanal', place: 'Pentas kampus', note: 'Penataan mikrofon minimal agar suara gamelan tetap alami, atas arahan pengrawit senior.', role: 'Sound engineer' },
        { title: 'Musik latar film pendek', year: 2023, medium: 'Komposisi & mixing 12 menit', place: 'Festival film mahasiswa', role: 'Produser musik' },
      ]),
      S.skills('Keahlian', { Studio: ['Pro Tools', 'Reaper', 'Mixing & mastering'], Panggung: ['Konsol digital', 'Sistem PA', 'Monitor panggung'] }),
    ],
  }),

  T('komposisi-musik', K, 'Komposisi Musik', 'akademik-merah', 'Partitur', 'Komposisi, aransemen, dan pertunjukan karya.', {
    person: person('Kezia Natalia Manuputty, S.Sn.', 'Komponis & arranger', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Ambon', status: 'Menerima komisi komposisi dan aransemen' },
      'Saya tumbuh dengan paduan suara gereja di Ambon. Karya saya mempertemukan teknik paduan suara dengan melodi lagu daerah Maluku yang saya pelajari dari para penyanyi tua.'),
    sections: [
      S.works('Karya', [
        { title: 'Suite "Pantai Laut"', year: 2025, medium: 'Paduan suara SATB & tifa, 14 menit', place: 'Resital tugas akhir', note: 'Mengolah lagu daerah dengan izin dan kredit kepada narasumber.', role: 'Komponis' },
        { title: 'Aransemen lagu daerah untuk orkes gesek', year: 2024, medium: '4 aransemen', place: 'Orkes mahasiswa', role: 'Arranger' },
        { title: 'Musik teater "Rumah Panggung"', year: 2023, medium: 'Musik 40 menit', place: 'Teater kampus', role: 'Komponis' },
      ]),
      S.skills('Keahlian', { Musik: ['Komposisi', 'Aransemen', 'Direksi paduan suara'], Alat: ['Sibelius', 'Logic Pro'] }),
    ],
  }),

  T('pedalangan', K, 'Seni Pedalangan', 'panggung-emas', 'Lakon', 'Pergelaran wayang, sanggit lakon, dan pendidikan.', {
    person: person('Wisnu Hadi Prayoga, S.Sn.', 'Dalang muda', { univ: 'Institut Seni Indonesia Surakarta', year: 'Lulus 2025', loc: 'Sukoharjo', status: 'Menerima pergelaran dan kelas wayang untuk pelajar' },
      'Saya belajar mendalang dari guru-guru di sanggar sejak kecil, lalu memperdalamnya di kampus. Pakeliran yang saya bawakan adalah warisan para empu; tugas saya menjaganya dan menyampaikannya kepada penonton masa kini.'),
    sections: [
      S.works('Pergelaran', [
        { title: 'Pakeliran padat lakon Dewaruci', year: 2025, medium: 'Wayang kulit, 2 jam', place: 'Ujian tugas akhir', note: 'Sanggit dibimbing dosen dan dalang senior; diiringi karawitan mahasiswa.', role: 'Dalang' },
        { title: 'Wayang untuk pelajar', year: 2024, medium: '6 pentas 45 menit', place: 'SD dan SMP di Sukoharjo', note: 'Lakon pendek dengan pengantar tentang tokoh dan nilai cerita.', role: 'Dalang & pengajar' },
        { title: 'Bersih desa', year: 2023, medium: 'Pergelaran semalam suntuk', place: 'Desa di Sukoharjo', role: 'Dalang pendamping' },
      ]),
      S.quote('Pakeliran itu milik bersama. Dalang muda harus rendah hati pada tradisi, tetapi berani berbicara dengan penonton zamannya.', 'Ki Sastro Wiyono', 'guru sanggar (tokoh fiktif)'),
    ],
  }),

  T('tata-kelola-seni', K, 'Tata Kelola Seni / Manajemen Seni', 'editorial-bata', 'Festival', 'Produksi acara seni, hibah, dan manajemen komunitas.', {
    person: person('Sekar Ayuningtyas, S.Sn.', 'Manajer produksi seni', { univ: 'Institut Seni Indonesia Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk manajer program atau produksi festival' },
      'Saya mengurus hal-hal yang tidak terlihat di panggung: anggaran, jadwal, izin, dan laporan hibah. Seniman bisa fokus berkarya ketika semua itu rapi.'),
    highlights: hl(['3', 'festival diproduksi'], ['Rp420 jt', 'anggaran dikelola'], ['2', 'hibah berhasil diajukan'], ['86', 'seniman terlibat']),
    sections: [
      S.exp('Pengalaman', [
        exp('2024', 'Manajer produksi', 'Festival seni pertunjukan kampung', ['Mengatur 14 pertunjukan di 5 lokasi kampung dengan 86 seniman.', 'Menyusun laporan pertanggungjawaban hibah tepat waktu.']),
        exp('2023', 'Asisten program', 'Ruang seni independen', ['Jadwal residensi, kontrak seniman, dan publikasi.']),
      ]),
      S.cred('Pelatihan', [cred('Manajemen seni pertunjukan', 'Lembaga kebudayaan', 2024)]),
    ],
  }),

  T('sinematografi', K, 'Sinematografi', 'panggung-merah', 'Frame', 'Penata kamera, pencahayaan, dan film pendek.', {
    person: person('Bagas Prakoso Aditama, S.Sn.', 'Sinematografer', { univ: 'Institut Kesenian Jakarta', year: 'Lulus 2025', loc: 'Jakarta Selatan', status: 'Terbuka untuk DOP, camera operator, atau gaffer' },
      'Saya menata cahaya untuk menyampaikan perasaan cerita. Film tugas akhir saya hampir seluruhnya disyut dengan cahaya lampu jalan dan lampu warung.'),
    sections: [
      S.works('Filmografi', [
        { title: 'Sampai Subuh', year: 2025, medium: 'Film pendek fiksi, 18 menit', place: 'Festival film pendek nasional (seleksi resmi)', note: 'Pencahayaan praktikal untuk adegan malam.', role: 'Director of photography' },
        { title: 'Tangan Pembatik', year: 2024, medium: 'Dokumenter, 12 menit', place: 'Kolaborasi dengan perajin batik', role: 'DOP' },
        { title: 'Video musik band indie', year: 2024, medium: '4 menit', place: 'Rilis digital', role: 'DOP' },
      ]),
      S.skills('Peralatan', { Kamera: ['Sony FX6', 'Blackmagic Pocket', 'ARRI Alexa Mini (workshop)'], Cahaya: ['Pencahayaan praktikal', 'LED', 'Grip dasar'] }),
    ],
  }),
];
