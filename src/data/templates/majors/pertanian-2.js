import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'pertanian';

export default [
  T('penyuluhan-pertanian', K, 'Penyuluhan & Komunikasi Pertanian', 'komunitas-hijau', 'Sekolah Lapang', 'Pendampingan kelompok tani, demplot, dan materi penyuluhan.', {
    person: person('Asep Saepuloh, S.Tr.P.', 'Penyuluh pertanian', { univ: 'Politeknik Pembangunan Pertanian Bogor', year: 'Lulus 2025', loc: 'Garut', status: 'Terbuka untuk penyuluh atau field officer' },
      'Saya lahir dari keluarga petani sayur di dataran tinggi Garut. Sebagai penyuluh, saya lebih banyak mendengar di saung daripada berbicara di depan kelas, dan saya baru merekomendasikan sesuatu setelah mencobanya di demplot.'),
    highlights: hl(['4', 'kelompok tani didampingi'], ['86', 'petani peserta'], ['1', 'demplot kentang'], ['+18%', 'hasil demplot vs kebiasaan']),
    sections: [
      S.proj('Kegiatan', [
        proj('Demplot pemupukan berimbang kentang', 'MT 2024', 'Penyuluh praktik', 'Petak perbandingan dosis anjuran dan kebiasaan petani, temu lapang saat panen.', 'Hasil 21,4 t/ha vs 18,1 t/ha; 2 kelompok mengadopsi pada musim berikutnya.'),
        proj('Kartu jadwal semprot berbasis pengamatan', '2024', 'Perancang materi', 'Kartu bergambar untuk mencatat serangan hama sebelum memutuskan menyemprot.', 'Dipakai 31 petani; biaya pestisida rerata turun Rp1,2 juta per musim.'),
      ]),
      S.exp('Pengalaman', [exp('2024', 'Praktik penyuluhan', 'Balai penyuluhan pertanian kecamatan', ['Kunjungan rutin kelompok tani, penyusunan RDKK, dan pencatatan programa penyuluhan.'])]),
      S.skills('Keahlian', { Penyuluhan: ['Sekolah lapang', 'Demplot', 'Fasilitasi kelompok'], Bahasa: ['Sunda', 'Indonesia'] }),
    ],
  }),

  T('teknologi-hasil-perikanan', K, 'Teknologi Hasil Perikanan', 'klinis-karang', 'Rantai Dingin', 'Pengolahan ikan, mutu, dan keamanan pangan hasil perikanan.', {
    person: person('Siti Rahmawati Laitupa, S.Pi.', 'QC hasil perikanan', { univ: 'Universitas Sam Ratulangi', year: 'Lulus 2025', loc: 'Bitung', status: 'Terbuka untuk QC cold storage atau pengolahan ikan' },
      'Saya bekerja di lantai produksi tuna beku, di mana suhu dan waktu menentukan segalanya. Saya juga mengembangkan produk dari kulit dan tulang ikan yang biasanya terbuang.'),
    highlights: hl(['−18 °C', 'standar suhu inti dipantau'], ['HACCP', 'tim magang'], ['1', 'produk dari limbah tulang'], ['0', 'temuan histamin di atas batas']),
    sections: [
      S.exp('Magang', [exp('Jul–Sep 2024', 'QC magang', 'Pabrik pengolahan tuna, Bitung', ['Pencatatan suhu inti saat penerimaan dan pembekuan; uji organoleptik harian.', 'Pengambilan sampel uji histamin sesuai rencana HACCP.'])]),
      S.proj('Penelitian', [proj('Kerupuk kalsium dari tulang tuna', '2024', 'Skripsi', 'Tepung tulang presto disubstitusikan 5–15% pada kerupuk tapioka.', 'Substitusi 10% disukai panelis dengan kadar kalsium 4,6 kali kontrol.', { specs: [['Uji', 'Kalsium, kerenyahan, hedonik'], ['Panelis', '30 orang']] })]),
      S.cred('Pelatihan', [cred('HACCP hasil perikanan', 'Balai pengujian mutu perikanan', 2024)]),
    ],
  }),

  T('perikanan-tangkap', K, 'Pemanfaatan Sumberdaya Perikanan', 'lapangan-laut', 'Log Kapal', 'Alat tangkap, operasi penangkapan, dan data hasil tangkapan.', {
    person: person('La Ode Muhammad Rusdi, S.Pi.', 'Perencana perikanan tangkap', { univ: 'Universitas Halu Oleo', year: 'Lulus 2025', loc: 'Kendari', status: 'Terbuka untuk observer kapal atau dinas perikanan' },
      'Saya ikut melaut dengan nelayan pancing ulur selama sebulan untuk mencatat hasil tangkapan per trip. Data kecil seperti ukuran ikan dan jam setting ternyata menentukan apakah stok ikan masih sehat.'),
    highlights: hl(['26', 'trip melaut didata'], ['1.380', 'ekor ikan diukur'], ['Observer', 'pelatihan'], ['62%', 'ikan layak tangkap (> Lm)']),
    sections: [
      S.table('Ringkasan hasil tangkapan pancing ulur', ['Jenis', 'Ekor', 'Panjang rerata', 'Layak tangkap'], [
        ['Madidihang', '412', '84 cm', '58%'],
        ['Cakalang', '706', '51 cm', '71%'],
        ['Tongkol', '262', '38 cm', '49%'],
      ], { note: 'Layak tangkap: panjang di atas ukuran pertama kali matang gonad (Lm).' }),
      S.exp('Pengalaman', [exp('2024', 'Enumerator & observer magang', 'Pelabuhan perikanan, Kendari', ['Pendataan logbook, pengukuran panjang ikan, dan wawancara nakhoda.'])]),
      S.cred('Pelatihan', [cred('Observer perikanan', 'Kementerian Kelautan dan Perikanan', 2024), cred('Basic Safety Training', 'Lembaga diklat pelayaran', 2023)]),
    ],
  }),

  T('manajemen-sumberdaya-perairan', K, 'Manajemen Sumberdaya Perairan', 'lapangan-sungai', 'Danau', 'Pemantauan ekosistem perairan dan pengelolaan berbasis data.', {
    person: person('Elisabeth Hutabarat, S.Pi.', 'Analis ekosistem perairan', { univ: 'Universitas Riau', year: 'Lulus 2025', loc: 'Pekanbaru', status: 'Terbuka untuk konsultan lingkungan atau lembaga konservasi' },
      'Saya meneliti sungai gambut yang airnya berwarna teh. Pekerjaan saya mengukur kualitas air, menghitung plankton, dan menerjemahkannya menjadi saran pengelolaan untuk desa.'),
    highlights: hl(['8', 'stasiun pengamatan'], ['6', 'bulan sampling'], ['41', 'genus plankton teridentifikasi'], ['1', 'publikasi']),
    sections: [
      S.proj('Penelitian', [proj('Struktur komunitas plankton di sungai gambut', '2024', 'Skripsi', 'Sampling bulanan di 8 stasiun, indeks keanekaragaman dan kualitas air.', 'Keanekaragaman rendah di hilir kanal perkebunan; rekomendasi zona penyangga.', { specs: [['Parameter', 'pH, DO, TOM, plankton'], ['Indeks', 'Shannon-Wiener, dominansi']] })]),
      S.pub('Publikasi', [pub('Hutabarat E, dkk. Komunitas fitoplankton sungai gambut di Riau.', 'Jurnal perikanan dan kelautan', 2025)]),
      S.skills('Keahlian', { Lapangan: ['Sampling plankton', 'Kualitas air', 'Perahu kecil'], Analisis: ['Identifikasi plankton', 'PAST', 'QGIS'] }),
    ],
  }),

  T('nutrisi-pakan', K, 'Nutrisi & Teknologi Pakan', 'metrik-emas', 'Ransum', 'Formulasi ransum, uji pakan, dan efisiensi biaya.', {
    person: person('Hendra Wijaya, S.Pt.', 'Nutrisionis pakan ternak', { univ: 'Universitas Gadjah Mada', year: 'Lulus 2025', loc: 'Sleman', status: 'Terbuka untuk feedmill atau peternakan ayam' },
      'Pakan adalah 70% biaya di peternakan ayam. Saya menyusun ransum termurah yang tetap memenuhi kebutuhan gizi, lalu membuktikannya di kandang dengan angka konversi pakan.'),
    highlights: hl(['FCR 1,48', 'ransum uji (broiler 35 hari)'], ['−Rp310/kg', 'biaya ransum'], ['400', 'ekor ayam percobaan'], ['WinFeed', 'alat formulasi']),
    sections: [
      S.proj('Penelitian', [proj('Maggot BSF sebagai pengganti tepung ikan', '2024', 'Skripsi', 'Substitusi 0–75% tepung ikan dengan maggot kering pada ransum broiler, 400 ekor, 35 hari.', 'Substitusi 50% memberi FCR setara kontrol dengan biaya pakan lebih murah.', { specs: [['Rancangan', 'RAL, 4 perlakuan × 5 ulangan'], ['Ternak', 'Broiler strain komersial']] })]),
      S.table('Performa 35 hari', ['Perlakuan', 'Bobot akhir', 'FCR', 'Biaya ransum/kg'], [
        ['Kontrol', '2.104 g', '1,47', 'Rp8.350'],
        ['Maggot 25%', '2.096 g', '1,48', 'Rp8.180'],
        ['Maggot 50%', '2.088 g', '1,48', 'Rp8.040'],
        ['Maggot 75%', '1.962 g', '1,56', 'Rp7.900'],
      ]),
      S.exp('Magang', [exp('2024', 'Magang QC bahan baku', 'Pabrik pakan, Jawa Tengah', ['Uji proksimat jagung dan bungkil kedelai, serta pengecekan kadar aflatoksin.'])]),
    ],
  }),

  T('teknologi-hasil-hutan', K, 'Teknologi Hasil Hutan', 'lapangan-kopi', 'Serat Kayu', 'Sifat kayu, pengolahan, dan produk hasil hutan.', {
    person: person('Yudha Pratama Kusuma, S.Hut.', 'Teknolog hasil hutan', { univ: 'Universitas Mulawarman', year: 'Lulus 2025', loc: 'Samarinda', status: 'Terbuka untuk industri kayu olahan atau QC' },
      'Saya meneliti kayu dari hutan rakyat yang jarang dilirik industri. Dengan pengeringan dan pengawetan yang tepat, kayu cepat tumbuh bisa jadi bahan mebel yang layak.'),
    highlights: hl(['4', 'jenis kayu diuji'], ['12%', 'kadar air target pengeringan'], ['+46%', 'kekerasan setelah densifikasi'], ['1', 'kiln dioperasikan']),
    sections: [
      S.proj('Penelitian', [proj('Densifikasi kayu sengon untuk lantai', '2024', 'Skripsi', 'Pengempaan panas 20–40% pada suhu 160 °C dan uji sifat mekanis.', 'Kompresi 30% menaikkan kekerasan 46% dengan pengembangan tebal di bawah 8%.', { specs: [['Standar uji', 'SNI & ASTM D143'], ['Alat', 'UTM, kempa panas']] })]),
      S.table('Sifat kayu uji', ['Perlakuan', 'Kerapatan', 'MOR (MPa)', 'Kekerasan (N)'], [
        ['Tanpa kempa', '0,31', '41', '1.420'],
        ['Kompresi 30%', '0,45', '63', '2.070'],
      ]),
      S.exp('Magang', [exp('2024', 'Magang produksi', 'Pabrik kayu lapis, Kalimantan Timur', ['Pemantauan kadar air veneer dan uji keteguhan rekat.'])]),
    ],
  }),

  T('konservasi-hutan', K, 'Konservasi Sumberdaya Hutan & Ekowisata', 'editorial-hijau', 'Satwa', 'Survei satwa, pengelolaan kawasan, dan ekowisata berbasis masyarakat.', {
    person: person('Rahmat Hidayatullah, S.Hut.', 'Konservasionis', { univ: 'Universitas Tanjungpura', year: 'Lulus 2025', loc: 'Pontianak', status: 'Terbuka untuk NGO konservasi atau taman nasional' },
      'Saya menghabiskan musim kemarau di hutan rawa gambut menghitung sarang orangutan bersama asisten lapangan dari desa. Bagi saya, konservasi berhasil jika warga sekitar ikut merasakan manfaatnya.'),
    highlights: hl(['32 km', 'transek sarang'], ['1,8 ind/km²', 'estimasi kepadatan'], ['6', 'pemandu lokal dilatih'], ['2', 'paket ekowisata']),
    sections: [
      S.proj('Pekerjaan lapangan', [
        proj('Survei sarang orangutan di hutan rawa gambut', '2024', 'Skripsi', 'Transek garis 32 km dengan metode penghitungan sarang dan analisis DISTANCE.', 'Kepadatan 1,8 individu/km²; sebaran tertinggi jauh dari bekas kebakaran.'),
        proj('Ekowisata susur sungai bersama desa', '2023', 'Fasilitator', 'Pelatihan pemandu lokal, aturan kunjungan, dan pembagian pendapatan disepakati warga.', 'Dua paket wisata berjalan dengan kelompok pengelola desa.'),
      ]),
      S.cred('Pelatihan', [cred('Survei satwa liar dan kamera jebak', 'Lembaga konservasi', 2024), cred('Pemandu wisata alam', 'Dinas pariwisata', 2023)]),
    ],
  }),

  T('mikrobiologi', K, 'Mikrobiologi', 'akademik-merah', 'Cawan Petri', 'Riset mikroba, laboratorium, dan aplikasi industri.', {
    person: person('Jessica Halim, S.Si.', 'Mikrobiolog', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk QC mikrobiologi atau R&D fermentasi' },
      'Saya tertarik pada mikroba dalam makanan fermentasi Nusantara. Skripsi saya mengisolasi bakteri asam laktat dari dadih dan menguji potensinya sebagai probiotik.'),
    highlights: hl(['56', 'isolat dikarakterisasi'], ['3', 'kandidat probiotik'], ['BSL-2', 'pelatihan keselamatan'], ['1', 'publikasi']),
    sections: [
      S.proj('Penelitian', [proj('Bakteri asam laktat dari dadih', '2024', 'Skripsi', 'Isolasi, uji ketahanan asam dan garam empedu, aktivitas antimikroba, dan identifikasi 16S rRNA.', 'Tiga isolat Lactobacillus bertahan pada pH 2,5 selama 3 jam.', { specs: [['Uji', 'Tahan asam, empedu, antimikroba'], ['Identifikasi', '16S rRNA']] })]),
      S.pub('Publikasi', [pub('Halim J, dkk. Potensi probiotik bakteri asam laktat dari dadih Sumatera Barat.', 'Jurnal mikrobiologi Indonesia', 2025)]),
      S.exp('Magang', [exp('2024', 'Analis mikrobiologi magang', 'Industri minuman', ['Uji ALT, kapang-khamir, dan coliform pada bahan baku dan produk jadi.'])]),
    ],
  }),
];
