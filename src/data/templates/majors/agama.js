import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'agama';

export default [
  T('pai', K, 'Pendidikan Agama Islam', 'akademik-hijau', 'Madrasah', 'Pengalaman mengajar, pembinaan, dan karya ilmiah.', {
    person: person('Muhammad Hafizh Ramadhan, S.Pd.', 'Guru Pendidikan Agama Islam', { univ: 'UIN Sunan Kalijaga Yogyakarta', year: 'Lulus 2025', loc: 'Yogyakarta', status: 'Terbuka untuk guru PAI SMP/SMA atau madrasah' },
      'Saya mengajar PAI dengan banyak diskusi dan contoh dari kehidupan siswa sendiri. Selain di kelas, saya membina kegiatan rohis dan program tahsin setiap pagi.'),
    highlights: hl(['16', 'minggu PPL'], ['42', 'siswa program tahsin'], ['5 juz', 'hafalan Al-Qur\'an'], ['1', 'artikel jurnal']),
    sections: [
      S.exp('Pengalaman mengajar', [
        exp('Agu–Des 2024', 'Guru praktikan PAI', 'SMA negeri, Yogyakarta', ['Mengajar kelas X dengan pendekatan diskusi kasus dan proyek.', 'Menyusun modul ajar dan asesmen sesuai Kurikulum Merdeka.']),
        exp('2022–2025', 'Pembina', 'Rohis sekolah dan TPA kampung', ['Program tahsin pagi untuk 42 siswa; mentoring pekanan.']),
      ]),
      S.proj('Penelitian', [proj('Metode diskusi kasus dalam pembelajaran akhlak', '2024', 'Skripsi', 'PTK dua siklus pada materi akhlak bermedia sosial.', 'Partisipasi diskusi siswa naik dari 38% ke 81%.')]),
      S.pub('Publikasi', [pub('Ramadhan MH. Pembelajaran akhlak bermedia sosial dengan diskusi kasus.', 'Jurnal pendidikan agama Islam', 2025)]),
    ],
  }),

  T('hukum-keluarga-islam', K, 'Hukum Keluarga Islam / Syariah', 'editorial-hijau', 'Mahkamah', 'Praktik peradilan agama, kajian, dan bantuan hukum.', {
    person: person('Siti Khadijah Lubis, S.H.', 'Sarjana hukum keluarga Islam', { univ: 'UIN Sumatera Utara', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk paralegal, KUA, atau kantor hukum' },
      'Saya magang di pengadilan agama dan lembaga bantuan hukum untuk perempuan. Saya terbiasa menyusun ringkasan perkara waris dan hak nafkah anak dengan bahasa yang dipahami para pihak.'),
    highlights: hl(['3 bulan', 'magang pengadilan agama'], ['48', 'berkas perkara dipelajari'], ['12', 'klien konsultasi didampingi'], ['PKPA', 'telah diikuti']),
    sections: [
      S.exp('Pengalaman', [
        exp('Jan–Mar 2024', 'Mahasiswa magang', 'Pengadilan agama, Medan', ['Mengikuti sidang perkara waris dan perceraian; membuat ringkasan 48 berkas.']),
        exp('2024', 'Relawan paralegal', 'Lembaga bantuan hukum perempuan', ['Mendampingi 12 klien dalam konsultasi hak nafkah dan hak asuh anak.']),
      ]),
      S.proj('Kajian', [proj('Pelaksanaan putusan nafkah anak pascaperceraian', '2024', 'Skripsi', 'Analisis 20 putusan dan wawancara dengan hakim dan mantan pasangan.', 'Rekomendasi mekanisme eksekusi nafkah yang lebih mudah diakses.')]),
      S.cred('Pelatihan', [cred('PKPA', 'Organisasi advokat', 2025), cred('Mediator non-hakim (dasar)', 'Lembaga pelatihan mediasi', 2024)]),
    ],
  }),

  T('kpi', K, 'Komunikasi & Penyiaran Islam', 'studio-biru', 'Siaran', 'Program siaran, konten dakwah, dan produksi media.', {
    person: person('Ahmad Rizky Firdaus, S.Sos.', 'Produser konten dan penyiar', { univ: 'UIN Sunan Gunung Djati Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk produser radio, TV, atau konten digital' },
      'Saya memproduksi program bincang tentang kehidupan anak muda dan nilai keagamaan yang disampaikan dengan tenang dan menghargai perbedaan pendapat.'),
    sections: [
      S.works('Karya', [
        { title: 'Siniar "Ngaji Pelan-pelan"', year: 2024, medium: '32 episode', place: 'Kanal kampus', note: 'Rata-rata 4.000 pendengar per episode.', role: 'Produser & host' },
        { title: 'Program pagi radio komunitas', year: 2024, medium: 'Siaran langsung, 5 hari/minggu', place: 'Radio komunitas, Bandung', role: 'Penyiar' },
        { title: 'Dokumenter pesantren kerajinan', year: 2023, medium: 'Video 11 menit', place: 'Festival film santri', role: 'Sutradara' },
      ]),
      S.skills('Keahlian', { Produksi: ['Penulisan naskah', 'Audio (Audition)', 'Video (Premiere)'], Siaran: ['Pembawa acara', 'Wawancara'] }),
    ],
  }),

  T('iat', K, 'Ilmu Al-Qur\'an & Tafsir', 'akademik-klasik', 'Kajian', 'Kajian tafsir, pengajaran, dan publikasi.', {
    person: person('Fathurrahman Al-Banjari, S.Ag.', 'Peneliti dan pengajar Al-Qur\'an', { univ: 'UIN Antasari Banjarmasin', year: 'Lulus 2025', loc: 'Banjarmasin', status: 'Melanjutkan studi atau pengajar' },
      'Saya mengkaji tafsir dengan membandingkan pendapat para mufasir secara jujur dan menyebut sumbernya dengan jelas. Saya juga mengajar tahsin untuk orang dewasa yang baru mulai belajar membaca Al-Qur\'an.'),
    highlights: hl(['30 juz', 'hafalan Al-Qur\'an'], ['Sanad', 'qiraah riwayat Hafs'], ['26', 'santri dewasa tahsin'], ['1', 'artikel jurnal']),
    sections: [
      S.text('Minat kajian', ['Tafsir tematik tentang lingkungan hidup dan sejarah penulisan tafsir di Nusantara.']),
      S.pub('Tulisan', [
        pub('Al-Banjari F. Ayat-ayat tentang air dalam tafsir Nusantara: kajian tematik.', 'Skripsi', 2025),
        pub('Al-Banjari F. Corak penafsiran ulama Banjar dalam naskah tafsir abad ke-20.', 'Jurnal studi Al-Qur\'an', 2024),
      ]),
      S.exp('Pengalaman', [exp('2021–sekarang', 'Pengajar tahsin dewasa', 'Masjid kampung, Banjarmasin', ['Kelas pekanan untuk 26 peserta usia 30–65 tahun.'])]),
    ],
  }),

  T('teologi', K, 'Teologi', 'akademik-biru', 'Pelayanan', 'Pelayanan, studi teologi, dan karya tulis.', {
    person: person('Samuel Kristian Manuputty, S.Th.', 'Teolog dan pelayan jemaat', { univ: 'Universitas Kristen Indonesia Maluku', year: 'Lulus 2025', loc: 'Ambon', status: 'Terbuka untuk pelayanan jemaat atau lembaga pendidikan' },
      'Saya menjalani praktik pelayanan di jemaat pesisir dan belajar bahwa khotbah yang baik dimulai dari mendengar. Kajian saya tentang peran gereja dalam rekonsiliasi pascakonflik di Maluku.'),
    highlights: hl(['6 bulan', 'praktik jemaat'], ['24', 'khotbah disampaikan'], ['3', 'kelompok katekisasi'], ['Yunani', 'Koine dasar']),
    sections: [
      S.exp('Praktik pelayanan', [exp('Jan–Jun 2024', 'Vikaris praktik', 'Jemaat pesisir, Maluku Tengah', ['Khotbah ibadah minggu dan ibadah rumah tangga; kunjungan jemaat lansia.', 'Mengajar 3 kelompok katekisasi remaja.'])]),
      S.proj('Kajian', [proj('Gereja dan rekonsiliasi pascakonflik di Ambon', '2024', 'Skripsi', 'Wawancara tokoh agama dan warga dari dua komunitas, serta kajian dokumen.', 'Menunjukkan peran kegiatan bersama lintas iman dalam membangun kepercayaan.')]),
      S.skills('Keahlian', { Studi: ['Eksegesis', 'Homiletika', 'Pastoral'], Bahasa: ['Yunani Koine (dasar)', 'Inggris'] }),
    ],
  }),

  T('pendidikan-agama-kristen', K, 'Pendidikan Agama Kristen', 'komunitas-biru', 'Sekolah Minggu', 'Mengajar PAK, pembinaan anak dan remaja.', {
    person: person('Maria Elisabeth Sihombing, S.Pd.K.', 'Guru Pendidikan Agama Kristen', { univ: 'Institut Agama Kristen Negeri Tarutung', year: 'Lulus 2025', loc: 'Tapanuli Utara', status: 'Terbuka untuk guru PAK SD/SMP' },
      'Saya mengajar PAK dengan cerita, lagu, dan proyek pelayanan kecil di sekitar sekolah. Bagi saya pendidikan iman yang baik terlihat dari cara siswa memperlakukan teman sekelasnya.'),
    highlights: hl(['16', 'minggu PPL'], ['60', 'anak sekolah minggu'], ['12', 'guru sekolah minggu dilatih'], ['1', 'modul ajar']),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru praktikan PAK', 'SMP negeri, Tarutung', ['Mengajar kelas VII dan VIII dengan pembelajaran berbasis proyek.']),
        exp('2021–sekarang', 'Koordinator sekolah minggu', 'Gereja setempat', ['Menyusun kurikulum tahunan dan melatih 12 guru sekolah minggu.']),
      ]),
      S.proj('Proyek', [proj('Proyek peduli lansia', '2024', 'Pembimbing', 'Siswa mengunjungi dan membantu lansia di sekitar sekolah sebagai bagian dari materi kasih.', 'Refleksi siswa menunjukkan pemahaman nilai yang lebih konkret.')]),
    ],
  }),

  T('pendidikan-agama-hindu', K, 'Pendidikan Agama Hindu', 'komunitas-jingga', 'Pasraman', 'Mengajar agama Hindu, pembinaan, dan kegiatan pasraman.', {
    person: person('I Made Dwi Saputra, S.Pd.H.', 'Guru Pendidikan Agama Hindu', { univ: 'Universitas Hindu Negeri I Gusti Bagus Sugriwa Denpasar', year: 'Lulus 2025', loc: 'Gianyar', status: 'Terbuka untuk guru agama Hindu' },
      'Saya mengajar agama Hindu dengan mengaitkan ajaran dengan kehidupan di rumah dan banjar. Di pasraman kilat saya membimbing anak-anak belajar kidung dan nilai-nilai Tri Kaya Parisudha.'),
    highlights: hl(['16', 'minggu PPL'], ['45', 'peserta pasraman kilat'], ['2', 'modul ajar disusun'], ['Kidung', 'pembina']),
    sections: [
      S.exp('Pengalaman', [
        exp('Agu–Des 2024', 'Guru praktikan', 'SMP negeri, Gianyar', ['Mengajar kelas VII dan IX; menyusun modul ajar berbasis cerita.']),
        exp('2023–2024', 'Pembina', 'Pasraman kilat desa', ['Pembinaan kidung dan nilai keagamaan untuk 45 anak selama liburan sekolah.']),
      ]),
      S.proj('Penelitian', [proj('Penanaman nilai Tri Kaya Parisudha melalui cerita', '2024', 'Skripsi', 'PTK pada siswa kelas VII dengan media cerita bergambar.', 'Skor sikap siswa meningkat pada observasi siklus kedua.')]),
      S.cred('Pelatihan', [cred('Pembina kidung dan dharmagita', 'Lembaga keagamaan setempat', 2024)]),
    ],
  }),
];
