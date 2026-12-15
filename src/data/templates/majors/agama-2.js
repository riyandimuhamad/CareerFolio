import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'agama';

export default [
  T('pendidikan-agama-katolik', K, 'Pendidikan Keagamaan Katolik', 'akademik-biru', 'Katekese', 'Pengajaran agama Katolik di sekolah dan pendampingan katekese.', {
    person: person('Fransiska Romana Daeng, S.Ag.', 'Guru agama Katolik & katekis', { univ: 'Sekolah Tinggi Pastoral (contoh)', year: 'Lulus 2025', loc: 'Ruteng', status: 'Terbuka untuk guru agama Katolik atau katekis paroki' },
      'Saya mengajar agama Katolik di sekolah dan mendampingi katekese anak di paroki. Saya percaya iman tumbuh lewat pengalaman, cerita Kitab Suci, dan teladan sehari-hari.'),
    highlights: hl(['4 kelas', 'agama Katolik SMP'], ['32', 'anak persiapan komuni pertama'], ['12', 'pertemuan katekese'], ['2', 'rekoleksi pelajar']),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru praktikan agama Katolik', 'SMP Katolik, Ruteng', ['Mengajar kelas VII–VIII dengan pendekatan pengalaman hidup.']),
        exp('2023–2025', 'Katekis pendamping', 'Paroki, Ruteng', ['Mendampingi persiapan komuni pertama untuk 32 anak bersama pastor paroki.']),
      ]),
      S.proj('Pembelajaran', [proj('Rekoleksi "Mengenal Diri"', '2024', 'Penyelenggara', 'Rekoleksi sehari untuk kelas VIII dengan refleksi, permainan, dan doa bersama.', 'Diikuti 96 siswa; menjadi agenda tahunan sekolah.')]),
    ],
  }),

  T('pendidikan-agama-buddha', K, 'Pendidikan Keagamaan Buddha', 'swiss-jingga', 'Sekolah Minggu Buddhis', 'Pengajaran agama Buddha dan pendampingan sekolah Minggu.', {
    person: person('Sinta Dewi Lim, S.Pd.B.', 'Guru agama Buddha', { univ: 'Sekolah Tinggi Agama Buddha (contoh)', year: 'Lulus 2025', loc: 'Tangerang', status: 'Terbuka untuk guru agama Buddha atau pembina sekolah Minggu Buddhis' },
      'Saya mengajar agama Buddha untuk siswa SD dan SMP, serta membina sekolah Minggu di vihara. Pelajaran favorit saya adalah latihan perhatian penuh sederhana sebelum belajar.'),
    highlights: hl(['60', 'anak sekolah Minggu'], ['5 menit', 'latihan meditasi sebelum belajar'], ['3', 'kelas agama Buddha'], ['1', 'buku kegiatan anak']),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru praktikan', 'Sekolah swasta, Tangerang', ['Mengajar agama Buddha kelas IV–VI dan VIII.']),
        exp('2022–2025', 'Pembina sekolah Minggu', 'Vihara, Tangerang', ['Menyusun materi cerita Jataka dan kegiatan untuk 60 anak, di bawah bimbingan pengurus vihara.']),
      ]),
      S.proj('Pembelajaran', [proj('Buku kegiatan "Hari-hari Penuh Perhatian"', '2024', 'Penyusun', 'Lembar kegiatan, cerita, dan latihan sederhana untuk anak 7–10 tahun.', 'Dipakai di 2 kelas sekolah Minggu.')]),
    ],
  }),

  T('pendidikan-agama-khonghucu', K, 'Pendidikan Agama Khonghucu', 'editorial-bata', 'Kitab Si Shu', 'Pengajaran agama Khonghucu dan kegiatan pembinaan umat muda.', {
    person: person('Kevin Wijaya Tan, S.Ag.', 'Guru agama Khonghucu', { univ: 'Sekolah Tinggi Agama Khonghucu (contoh)', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk guru agama Khonghucu' },
      'Saya mengajar agama Khonghucu di sekolah dan membina remaja di tempat ibadah. Pelajaran tentang bakti kepada orang tua dan sikap junzi saya kaitkan dengan kehidupan sehari-hari siswa.'),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru praktikan', 'Sekolah swasta, Bogor', ['Mengajar agama Khonghucu untuk siswa SMP dan SMA lintas kelas.']),
        exp('2022–2025', 'Pembina remaja', 'Tempat ibadah umat Khonghucu, Bogor', ['Kelas pembacaan Kitab Si Shu dan diskusi bulanan, bersama rohaniwan setempat.']),
      ]),
      S.proj('Pembelajaran', [proj('Jurnal bakti', '2024', 'Perancang', 'Siswa mencatat satu tindakan bakti setiap minggu dan merefleksikannya di kelas.', 'Diikuti 24 siswa selama satu semester.')]),
    ],
  }),

  T('studi-agama-agama', K, 'Studi Agama-Agama', 'komunitas-ungu', 'Dialog', 'Riset keagamaan, dialog lintas iman, dan kerukunan.', {
    person: person('Ahmad Fauzan Hidayat, S.Ag.', 'Peneliti & fasilitator dialog lintas iman', { univ: 'UIN Sunan Kalijaga Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk lembaga riset atau organisasi kerukunan' },
      'Saya mempelajari bagaimana umat berbagai agama hidup bertetangga. Dalam setiap riset, saya meminta narasumber menceritakan imannya dengan kata-kata mereka sendiri.'),
    highlights: hl(['5', 'kelompok agama dalam riset'], ['14', 'forum dialog difasilitasi'], ['40', 'narasumber'], ['1', 'artikel']),
    sections: [
      S.proj('Riset & program', [
        proj('Praktik bertetangga di kampung multiagama', '2024', 'Peneliti (skripsi)', 'Etnografi 6 bulan dan wawancara 40 narasumber dari 5 kelompok agama.', 'Menemukan peran ronda dan arisan sebagai ruang perjumpaan sehari-hari.'),
        proj('Kemah pemuda lintas iman', '2023', 'Fasilitator', 'Kunjungan rumah ibadah dan diskusi kelompok untuk 60 pemuda.', 'Dilaksanakan dengan izin dan pendampingan pengurus tiap rumah ibadah.'),
      ]),
      S.pub('Publikasi', [pub('Hidayat AF. Ronda dan arisan: ruang perjumpaan warga lintas iman di kampung kota.', 'Jurnal studi agama', 2025)]),
    ],
  }),

  T('manajemen-dakwah', K, 'Manajemen Dakwah', 'metrik-teal', 'Masjid Makmur', 'Manajemen masjid, program dakwah, dan pengelolaan lembaga.', {
    person: person('Muhammad Iqbal Ramadhan, S.Sos.', 'Pengelola program masjid', { univ: 'UIN Syarif Hidayatullah Jakarta', year: 'Lulus 2025', loc: 'Bekasi', status: 'Terbuka untuk manajer program lembaga dakwah atau masjid' },
      'Saya membantu takmir mengelola masjid seperti lembaga yang baik: program jelas, laporan keuangan terbuka, dan kegiatan yang dekat dengan warga sekitar.'),
    highlights: hl(['3×', 'jamaah kajian remaja'], ['Bulanan', 'laporan keuangan terbuka'], ['6', 'program baru'], ['40', 'relawan remaja']),
    sections: [
      S.proj('Program', [proj('Revitalisasi kegiatan remaja masjid', '2024', 'Koordinator program', 'Kajian santai, bimbingan belajar, dan kelas keterampilan bersama remaja kompleks.', 'Peserta kajian remaja naik dari 15 menjadi 45 orang per pekan.')]),
      S.exp('Pengalaman', [exp('2023–2025', 'Sekretaris takmir', 'Masjid perumahan, Bekasi', ['Menyusun laporan keuangan bulanan yang dipasang di papan masjid dan grup warga.'])]),
      S.skills('Keahlian', { Manajemen: ['Perencanaan program', 'Pelaporan keuangan', 'Koordinasi relawan'], Media: ['Desain poster', 'Media sosial'] }),
    ],
  }),

  T('bimbingan-konseling-islam', K, 'Bimbingan & Konseling Islam', 'klinis-langit', 'Ruang Dengar', 'Konseling individu dan kelompok di sekolah dan lembaga.', {
    person: person('Aisyah Nurul Hikmah, S.Sos.', 'Konselor', { univ: 'UIN Walisongo Semarang', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk konselor sekolah, pesantren, atau lembaga sosial' },
      'Saya mendengarkan dulu sebelum memberi nasihat. Konseling kelompok di madrasah mengajarkan saya bahwa banyak santri hanya butuh ruang aman untuk bercerita.'),
    highlights: hl(['48', 'sesi konseling individu'], ['6', 'kelompok konseling'], ['Rujukan', 'ke psikolog bila perlu'], ['100%', 'kerahasiaan terjaga']),
    sections: [
      S.exp('Praktik', [exp('2024', 'Konselor praktikan', 'Madrasah aliyah, Semarang', ['48 sesi konseling individu dan 6 kelompok tentang manajemen stres dan rindu rumah bagi santri mukim.', 'Merujuk 3 kasus ke psikolog sesuai prosedur sekolah.'])]),
      S.proj('Program', [proj('Kelompok "Teman Cerita" untuk santri baru', '2024', 'Fasilitator', '6 pertemuan dengan teknik konseling kelompok dan refleksi nilai keagamaan.', 'Skor skala penyesuaian diri naik pada 21 dari 24 peserta.')]),
      S.cred('Pelatihan', [cred('Pertolongan pertama psikologis', 'Lembaga psikologi', 2024)]),
    ],
  }),

  T('aqidah-filsafat-islam', K, 'Aqidah & Filsafat Islam', 'akademik-hijau', 'Kalam', 'Kajian pemikiran Islam, filsafat, dan penulisan akademik.', {
    person: person('Hilmi Zakaria Anshori, S.Ag.', 'Peneliti pemikiran Islam', { univ: 'UIN Sunan Ampel Surabaya', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk riset, penerbitan, atau studi lanjut' },
      'Saya mempelajari perdebatan para mutakallimin dan filsuf Muslim tentang akal dan wahyu. Saya berusaha membaca mereka dari teks aslinya dan menuliskannya dengan bahasa yang bisa dipahami pembaca umum.'),
    sections: [
      S.pub('Publikasi & tulisan', [
        pub('Anshori HZ. Akal dan wahyu dalam pemikiran Ibn Rushd: telaah Fasl al-Maqal.', 'Jurnal filsafat Islam', 2025),
        pub('Anshori HZ. Membaca ulang etika Miskawaih untuk pendidikan karakter.', 'Prosiding seminar nasional', 2024),
      ]),
      S.exp('Pengalaman', [exp('2023–2025', 'Asisten peneliti', 'Pusat kajian pemikiran Islam kampus', ['Transliterasi dan penerjemahan naskah Arab klasik untuk proyek dosen.'])]),
      S.skills('Keahlian', { Bahasa: ['Arab klasik', 'Inggris akademik'], Riset: ['Analisis teks', 'Penulisan ilmiah'] }),
    ],
  }),

  T('sejarah-peradaban-islam', K, 'Sejarah Peradaban Islam', 'editorial-krem', 'Naskah', 'Riset sejarah Islam Nusantara, naskah, dan situs.', {
    person: person('Nurul Izzah Pohan, S.Hum.', 'Peneliti sejarah Islam', { univ: 'UIN Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk museum, lembaga riset, atau studi lanjut' },
      'Saya meneliti jejak Islam di pesisir timur Sumatera melalui nisan, naskah, dan cerita lisan. Setiap kunjungan ke situs dilakukan dengan izin juru kunci dan masyarakat setempat.'),
    sections: [
      S.works('Riset', [
        { title: 'Inventarisasi nisan kuno di pesisir timur', year: 2024, medium: 'Survei lapangan, 46 nisan', place: 'Skripsi', note: 'Pendokumentasian foto dan transliterasi inskripsi bersama dosen pembimbing.', role: 'Peneliti' },
        { title: 'Katalog naskah koleksi keluarga', year: 2023, medium: '18 naskah Arab-Melayu', place: 'Proyek digitalisasi', note: 'Naskah tetap disimpan keluarga pemilik.', role: 'Pencatat' },
        { title: 'Pameran "Jejak Pesisir"', year: 2023, medium: 'Pameran sejarah', place: 'Museum kampus', role: 'Penyusun narasi' },
      ]),
      S.skills('Keahlian', { Filologi: ['Arab-Melayu (Jawi)', 'Transliterasi'], Lapangan: ['Survei situs', 'Wawancara sejarah lisan'] }),
    ],
  }),

  T('manajemen-zakat-wakaf', K, 'Manajemen Zakat & Wakaf', 'metrik-zamrud', 'Amil', 'Penghimpunan, penyaluran, dan pelaporan zakat serta wakaf.', {
    person: person('Rahmat Hidayatullah, S.E.', 'Staf program zakat dan wakaf', { univ: 'Institut Agama Islam Tazkia (contoh)', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk lembaga amil zakat atau nazhir wakaf' },
      'Saya mengelola dana umat dengan prinsip amanah: setiap rupiah tercatat dan penerima manfaat ditentukan lewat survei. Magang saya membantu menyusun program zakat produktif untuk pedagang kecil.'),
    highlights: hl(['84', 'mustahik zakat produktif'], ['62%', 'usaha bertahan setelah 1 tahun'], ['PSAK 109', 'pelaporan'], ['Amil', 'sertifikasi']),
    sections: [
      S.proj('Program', [proj('Zakat produktif pedagang kecil', '2024', 'Staf program (magang)', 'Survei kelayakan, modal usaha, dan pendampingan bulanan untuk 84 mustahik.', '62% usaha masih berjalan setelah satu tahun.')]),
      S.exp('Magang', [exp('2024', 'Magang', 'Lembaga amil zakat, Bogor', ['Pencatatan penghimpunan dan penyaluran sesuai PSAK 109.'])]),
      S.cred('Sertifikasi', [cred('Amil zakat', 'Lembaga sertifikasi profesi', 2024)]),
    ],
  }),
];
