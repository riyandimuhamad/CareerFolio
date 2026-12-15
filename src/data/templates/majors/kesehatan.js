import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'kesehatan';

export default [
  T('dokter-umum', K, 'Pendidikan Dokter', 'klinis-teal', 'Klinik Teduh', 'Rotasi klinis, logbook kasus anonim, dan riset sebagai bukti kesiapan internsip.', {
    person: person('dr. Nadia Prameswari', 'Dokter muda, menunggu jadwal internsip', { univ: 'Universitas Airlangga', year: 'Lulus profesi 2026', loc: 'Surabaya', status: 'Siap internsip Februari 2027', registry: { label: 'Nomor UKMPPD', value: '2026-11-04517' } },
      'Menyelesaikan kepaniteraan klinik di 14 stase dengan minat pada kegawatdaruratan dan penyakit dalam. Terbiasa menyusun SOAP rapi, bekerja dengan perawat jaga malam, dan menjelaskan rencana terapi kepada keluarga pasien dalam bahasa yang mudah dipahami.'),
    highlights: hl(['14', 'stase kepaniteraan'], ['312', 'kasus tercatat di logbook'], ['3,71', 'IPK pendidikan dokter'], ['2', 'poster ilmiah nasional']),
    sections: [
      S.exp('Rotasi klinis', [
        exp('Jan–Mar 2026', 'Ilmu Penyakit Dalam', 'RSUD Dr. Soetomo, Surabaya', ['Follow-up harian 6–8 pasien bangsal; terbanyak DM tipe 2 dengan komplikasi dan CKD.', 'Asistensi pungsi asites dan pemasangan NGT di bawah supervisi residen.']),
        exp('Okt–Des 2025', 'Ilmu Kesehatan Anak', 'RSUD Sidoarjo', ['Triase IGD anak shift malam; tata laksana kejang demam dan dehidrasi sedang.', 'Menyusun leaflet pemberian oralit yang kini dipakai di poli anak.']),
        exp('Jul–Sep 2025', 'Ilmu Bedah', 'RSUD Dr. Soetomo, Surabaya', ['Asisten kedua pada 21 operasi elektif; hecting luka di IGD lebih dari 40 kali.']),
      ]),
      S.table('Logbook kasus (ringkas, anonim)', ['Stase', 'Kasus', 'Peran', 'Jumlah'], [
        ['Penyakit Dalam', 'DM tipe 2 dengan ulkus kaki', 'Follow-up & edukasi', '18'],
        ['Anak', 'Kejang demam sederhana', 'Anamnesis & tata laksana awal', '11'],
        ['Obgyn', 'Persalinan normal', 'Pertolongan dengan supervisi bidan', '9'],
        ['Bedah', 'Vulnus laceratum', 'Hecting & perawatan luka', '43'],
        ['Neurologi', 'Stroke iskemik akut', 'Pemeriksaan NIHSS', '7'],
      ], { note: 'Identitas pasien tidak dicantumkan. Rincian lengkap tersedia saat wawancara.' }),
      S.pub('Riset & publikasi', [
        pub('Prameswari N, Hadi S. Kepatuhan minum obat antihipertensi pada lansia di Puskesmas Mulyorejo: studi potong lintang.', 'Poster, Pertemuan Ilmiah Tahunan PAPDI', 2025),
        pub('Prameswari N, dkk. Gambaran waktu tanggap triase IGD selama akhir pekan.', 'Poster, Temu Ilmiah Mahasiswa Kedokteran', 2024),
      ]),
      S.cred('Sertifikasi', [cred('Basic Life Support', 'PERKI', 2025), cred('ACLS', 'PERKI', 2026), cred('Pelatihan PPI dasar', 'RSUD Dr. Soetomo', 2025)]),
      S.quote('Nadia konsisten datang lebih awal untuk visite dan tidak segan bertanya ketika ragu. Catatan klinisnya termasuk yang paling bisa diandalkan di angkatannya.', 'dr. Hendra Wijaya, Sp.PD', 'pembimbing stase Penyakit Dalam'),
    ],
  }),

  T('kedokteran-gigi', K, 'Kedokteran Gigi', 'klinis-gigi', 'Senyum Rapi', 'Daftar requirement klinik, dokumentasi perawatan sebelum–sesudah, dan pengabdian.', {
    person: person('drg. Kevin Hartanto', 'Dokter gigi muda, minat konservasi gigi', { univ: 'Universitas Gadjah Mada', year: 'Lulus profesi 2026', loc: 'Yogyakarta', status: 'Terbuka untuk praktik di klinik', registry: { label: 'Sertifikat kompetensi', value: 'SK-DG/2026/0381' } },
      'Menuntaskan seluruh requirement klinik profesi lebih awal satu semester. Paling nyaman di restorasi estetik dan perawatan saluran akar gigi anterior, dan terbiasa menenangkan pasien yang cemas ke dokter gigi.'),
    highlights: hl(['126', 'pasien ditangani di RSGM'], ['34', 'restorasi resin komposit'], ['12', 'perawatan saluran akar'], ['5', 'bakti sosial sekolah']),
    sections: [
      S.table('Requirement klinik yang diselesaikan', ['Departemen', 'Tindakan', 'Target', 'Selesai'], [
        ['Konservasi', 'Restorasi kelas I–V', '25', '34'],
        ['Konservasi', 'Perawatan saluran akar', '8', '12'],
        ['Periodonsia', 'Scaling & root planing', '15', '21'],
        ['Bedah mulut', 'Ekstraksi gigi permanen', '20', '27'],
        ['Prostodonsia', 'Gigi tiruan sebagian lepasan', '4', '5'],
      ]),
      S.proj('Kasus pilihan', [
        proj('Restorasi diastema sentral', 'Apr 2026', 'Operator', 'Pasien 19 tahun dengan celah 1,8 mm di antara gigi seri atas. Direstorasi langsung dengan resin komposit teknik layering tanpa preparasi.', 'Pasien kontrol 3 bulan: warna stabil, tidak ada keluhan.'),
        proj('PSA gigi 21 pasca trauma', 'Feb 2026', 'Operator', 'Nekrosis pulpa setelah jatuh dari motor. Perawatan saluran akar satu kunjungan dengan obturasi teknik kondensasi lateral.', 'Foto periapikal 6 bulan: tidak ada lesi baru.'),
      ]),
      S.exp('Pengabdian', [
        exp('2024–2025', 'Koordinator bakti sosial gigi', 'BEM Fakultas Kedokteran Gigi', ['Pemeriksaan dan penyuluhan sikat gigi untuk 640 siswa SD di Kabupaten Gunungkidul.', 'Menyusun lembar rujukan sederhana untuk puskesmas setempat.']),
      ]),
      S.cred('Pelatihan', [cred('Workshop rubber dam & isolasi', 'PDGI Cabang Yogyakarta', 2025), cred('Basic Life Support', 'RSUP Dr. Sardjito', 2025)]),
    ],
  }),

  T('keperawatan', K, 'Keperawatan', 'klinis-biru', 'Asuhan', 'Praktik klinik per ruang rawat, asuhan keperawatan, dan kompetensi yang sudah diuji.', {
    person: person('Ns. Rahmat Hidayat, S.Kep.', 'Perawat, minat keperawatan kritis', { univ: 'Universitas Padjadjaran', year: 'Lulus profesi Ners 2026', loc: 'Bandung', status: 'Mencari posisi perawat pelaksana ICU/IGD', registry: { label: 'STR', value: 'Dalam proses penerbitan' } },
      'Ners lulusan 2026 dengan pengalaman praktik paling panjang di ICU dewasa dan IGD. Teliti dalam pemantauan hemodinamik dan pencatatan balans cairan, serta terbiasa bekerja dalam pergantian shift tiga kali sehari.'),
    highlights: hl(['8', 'ruang praktik profesi'], ['96', 'askep didokumentasikan'], ['Lulus', 'Uji Kompetensi Ners 2026'], ['3,62', 'IPK sarjana']),
    sections: [
      S.exp('Praktik profesi Ners', [
        exp('Mar–Apr 2026', 'Keperawatan Kritis', 'ICU Dewasa, RSUP Dr. Hasan Sadikin', ['Merawat pasien terpasang ventilator: suction tertutup, oral hygiene, posisi tiap 2 jam.', 'Menghitung balans cairan per shift dan melaporkan perubahan ke perawat penanggung jawab.']),
        exp('Jan–Feb 2026', 'Keperawatan Gawat Darurat', 'IGD RSUD Kota Bandung', ['Triase ATS, pemasangan infus dan kateter urin, pendampingan RJP pada 3 kejadian henti jantung.']),
        exp('Okt–Des 2025', 'Keperawatan Komunitas', 'Puskesmas Ibrahim Adjie', ['Kunjungan rumah 12 keluarga dengan hipertensi; senam lansia mingguan bersama kader.']),
      ]),
      S.table('Kompetensi tindakan', ['Tindakan', 'Mandiri', 'Dengan supervisi'], [
        ['Pemasangan infus perifer', '41', '6'],
        ['Pemasangan NGT', '9', '4'],
        ['Perawatan luka modern', '17', '3'],
        ['Pemberian obat IV & drip', '120+', '—'],
        ['EKG 12 sadapan', '23', '2'],
      ]),
      S.proj('Asuhan keperawatan pilihan', [
        proj('Pencegahan dekubitus di ICU', 'Apr 2026', 'Mahasiswa profesi', 'Menerapkan skala Braden harian dan jadwal reposisi tertulis di samping tempat tidur untuk 5 pasien imobil.', 'Tidak ada luka tekan baru selama 4 minggu praktik.'),
        proj('Edukasi minum obat hipertensi', 'Nov 2025', 'Ketua kelompok', 'Membuat kotak obat mingguan dari kardus bekas dan kartu jadwal bergambar untuk lansia.', 'Tekanan darah rata-rata 12 keluarga turun dari 158/96 ke 142/88 mmHg dalam 6 minggu.'),
      ]),
      S.cred('Sertifikasi', [cred('BTCLS', 'HIPGABI', 2025), cred('Pelatihan Pencegahan & Pengendalian Infeksi', 'RSUP Dr. Hasan Sadikin', 2026)]),
    ],
  }),

  T('kebidanan', K, 'Kebidanan', 'komunitas-mawar', 'Pendamping Ibu', 'Asuhan berkesinambungan, pertolongan persalinan, dan kelas ibu hamil.', {
    person: person('Bd. Fitri Handayani, S.Tr.Keb.', 'Bidan, fokus asuhan kehamilan dan nifas', { univ: 'Poltekkes Kemenkes Semarang', year: 'Lulus profesi Bidan 2026', loc: 'Semarang', status: 'Terbuka untuk puskesmas atau klinik pratama' },
      'Bidan yang paling senang berada di kelas ibu hamil dan kunjungan nifas. Selama profesi, saya mendampingi 4 ibu sejak trimester kedua sampai 40 hari pascasalin, dan belajar bahwa kepercayaan dibangun dari hal kecil seperti menepati jam kunjungan.'),
    highlights: hl(['52', 'persalinan normal didampingi'], ['4', 'asuhan berkesinambungan (COC)'], ['18', 'kelas ibu hamil difasilitasi'], ['0', 'komplikasi tak terdeteksi']),
    sections: [
      S.proj('Asuhan kebidanan berkesinambungan', [
        proj('Ny. S, G2P1A0, 24 minggu sampai nifas', 'Agu 2025 – Jan 2026', 'Bidan pendamping', 'Pemantauan ANC rutin, deteksi anemia ringan (Hb 10,2 g/dL), konseling gizi dengan bahan pangan lokal, dan rencana persalinan bersama suami.', 'Persalinan spontan di puskesmas, bayi 3.100 g, IMD berhasil, ASI eksklusif berjalan.'),
        proj('Kelas ibu hamil Kelurahan Tlogosari', 'Sep–Des 2025', 'Fasilitator', 'Enam pertemuan: tanda bahaya kehamilan, senam hamil, persiapan menyusui, dan peran suami.', 'Kehadiran rata-rata 14 ibu; 3 kasus tekanan darah tinggi dirujuk lebih awal.'),
      ]),
      S.exp('Praktik klinik', [
        exp('2025', 'Kamar bersalin', 'RSUD K.R.M.T. Wongsonegoro', ['Pertolongan persalinan dengan 60 langkah APN, penjahitan laserasi derajat 1–2.']),
        exp('2024', 'Puskesmas Pegandan', 'Poli KIA & KB', ['Pemasangan implan dan IUD dengan supervisi; konseling KB pascasalin.']),
      ]),
      S.cred('Sertifikasi', [cred('Asuhan Persalinan Normal (APN)', 'JNPK-KR', 2025), cred('Konselor menyusui', 'Sentra Laktasi Indonesia', 2025)]),
      S.quote('Fitri selalu menuliskan rencana kunjungan berikutnya di buku KIA pasien. Hal sederhana yang membuat ibu merasa diperhatikan.', 'Bd. Sri Wahyuni, S.ST.', 'pembimbing lahan Puskesmas Pegandan'),
    ],
  }),

  T('farmasi', K, 'Farmasi', 'klinis-hijau', 'Racik', 'Praktik kerja profesi apoteker, pelayanan informasi obat, dan riset formulasi.', {
    person: person('apt. Dimas Anggara, S.Farm.', 'Apoteker, minat farmasi klinis', { univ: 'Universitas Indonesia', year: 'Lulus profesi Apoteker 2026', loc: 'Depok', status: 'Mencari posisi apoteker rumah sakit' },
      'Apoteker baru yang paling betah di bagian pelayanan informasi obat. Selama PKPA, saya menemukan dan melaporkan 9 potensi interaksi obat yang kemudian ditindaklanjuti dokter penanggung jawab.'),
    highlights: hl(['3', 'tempat PKPA'], ['9', 'DRP terlapor & ditindaklanjuti'], ['210', 'resep ditelaah'], ['1', 'riset formulasi selesai']),
    sections: [
      S.exp('Praktik Kerja Profesi Apoteker', [
        exp('Jan–Feb 2026', 'Farmasi rumah sakit', 'Instalasi Farmasi RSUD Depok', ['Telaah resep rawat inap, rekonsiliasi obat pasien baru, visite bersama tim PPA.', 'Menyusun daftar obat high-alert berwarna untuk ruang rawat penyakit dalam.']),
        exp('Nov–Des 2025', 'Apotek komunitas', 'Apotek jaringan nasional, Jakarta Selatan', ['Swamedikasi batuk-pilek, PIO untuk pasien DM baru, pencatatan narkotika & psikotropika.']),
        exp('Okt 2025', 'Industri', 'Industri farmasi di Bogor (bagian QC)', ['Uji disolusi tablet dan pengolahan data dengan lembar kerja tervalidasi.']),
      ]),
      S.table('Masalah terkait obat yang ditemukan', ['Jenis DRP', 'Contoh', 'Tindak lanjut'], [
        ['Interaksi obat', 'Simvastatin + klaritromisin', 'Statin ditunda selama antibiotik'],
        ['Dosis berlebih', 'Ranitidin pada gangguan ginjal', 'Penyesuaian dosis sesuai CrCl'],
        ['Duplikasi terapi', 'Dua obat golongan PPI', 'Satu dihentikan'],
      ], { note: 'Data dari PKPA rumah sakit; tidak memuat identitas pasien.' }),
      S.proj('Riset', [
        proj('Formulasi gel ekstrak daun jambu biji', '2024', 'Skripsi', 'Optimasi carbopol 0,5–1,5% untuk gel antijerawat; uji pH, viskositas, daya sebar, dan stabilitas siklus beku-cair.', 'Formula 1% stabil selama 6 siklus dengan pH 5,8.', { specs: [['Metode', 'Desain faktorial 2²'], ['Uji', 'Daya hambat terhadap C. acnes']] }),
      ]),
      S.cred('Sertifikasi', [cred('Sertifikat Kompetensi Apoteker', 'IAI', 2026), cred('Pelatihan CPOB dasar', 'BPOM (webinar)', 2025)]),
    ],
  }),

  T('gizi', K, 'Ilmu Gizi', 'komunitas-hijau', 'Piring Seimbang', 'Asuhan gizi klinik, program gizi masyarakat, dan menu yang terukur.', {
    person: person('Ayu Lestari, S.Gz.', 'Nutrisionis, minat gizi anak dan masyarakat', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk program gizi daerah' },
      'Lulusan gizi yang menyukai pekerjaan lapangan. Pernah menyusun 4 minggu siklus menu PMT berbahan lokal untuk balita gizi kurang dan menghitung biaya per porsinya agar bisa dilanjutkan desa.'),
    highlights: hl(['38', 'balita dipantau 3 bulan'], ['Rp4.900', 'biaya per porsi PMT lokal'], ['12', 'pasien asuhan gizi klinik'], ['2', 'lomba inovasi pangan']),
    sections: [
      S.proj('Program gizi masyarakat', [
        proj('PMT lokal untuk balita gizi kurang', 'Jul–Sep 2025', 'Penyusun menu & pelatih kader', 'Siklus menu 28 hari dari tempe, telur, ikan pindang, dan labu kuning; kader dilatih menimbang porsi dengan takaran rumah tangga.', '27 dari 38 balita naik ke status gizi baik pada penimbangan bulan ketiga.', { specs: [['Energi/porsi', '±350 kkal'], ['Protein/porsi', '±12 g']] }),
        proj('Edukasi isi piringku di SD', 'Mar 2025', 'Ketua tim', 'Permainan kartu kelompok pangan untuk kelas 4–6 di dua SD.', 'Skor pengetahuan naik dari 58 ke 81 (pre-post test, n=96).'),
      ]),
      S.exp('Praktik kerja lapangan', [
        exp('2024', 'Asuhan gizi klinik', 'Instalasi Gizi RSUP Dr. Kariadi', ['Skrining NRS-2002, perencanaan diet DM dan rendah garam, edukasi pasien pulang.']),
        exp('2024', 'Manajemen sistem penyelenggaraan makanan', 'Dapur rumah sakit', ['Menghitung standar porsi dan sisa makanan pasien selama 2 minggu.']),
      ]),
      S.skills('Keahlian', { 'Analisis': ['NutriSurvey', 'WHO Anthro', 'Excel'], 'Lapangan': ['Antropometri', 'Recall 24 jam', 'FFQ'], 'Komunikasi': ['Konseling gizi', 'Pelatihan kader'] }),
      S.quote('Menu yang disusun Ayu tidak hanya benar hitungannya, tapi juga disukai anak-anak. Itu yang membuat programnya jalan terus.', 'Ibu Suparmi', 'kader posyandu Desa Sumberejo'),
    ],
  }),

  T('kesmas', K, 'Kesehatan Masyarakat', 'metrik-zamrud', 'Data Puskesmas', 'Analisis data kesehatan, evaluasi program, dan intervensi berbasis bukti.', {
    person: person('Rizky Ananda Putra, S.K.M.', 'Epidemiolog muda', { univ: 'Universitas Hasanuddin', year: 'Lulus 2025', loc: 'Makassar', status: 'Terbuka untuk posisi analis data kesehatan' },
      'Peminatan epidemiologi yang terbiasa mengubah register puskesmas menjadi keputusan. Pernah membersihkan 3 tahun data kunjungan TB dan menemukan kelurahan dengan keterlambatan diagnosis tertinggi.'),
    highlights: hl(['4.812', 'rekam kasus TB dianalisis'], ['31%', 'kasus putus berobat turun'], ['6', 'dasbor program dibuat'], ['3,78', 'IPK']),
    sections: [
      S.proj('Proyek analisis', [
        proj('Pemetaan keterlambatan diagnosis TB', '2025', 'Analis (magang Dinkes)', 'Menggabungkan register TB 2021–2024 dari 12 puskesmas, menghitung median waktu gejala-diagnosis per kelurahan.', '3 kelurahan prioritas untuk investigasi kontak aktif.', { specs: [['Data', '4.812 kasus'], ['Alat', 'R, QGIS'], ['Median keterlambatan', '41 hari']] }),
        proj('Pengingat minum obat via WhatsApp', '2024', 'Koordinator uji coba', 'Pesan pengingat terjadwal untuk 60 pasien TB fase lanjutan dibandingkan 60 pasien kontrol.', 'Putus berobat turun dari 13% ke 9% (selisih relatif 31%).'),
        proj('Dasbor imunisasi dasar lengkap', '2024', 'Pembuat dasbor', 'Looker Studio dari spreadsheet bulanan puskesmas.', 'Dipakai di lokakarya mini bulanan.'),
      ]),
      S.table('Indikator yang biasa saya kerjakan', ['Program', 'Indikator', 'Sumber data'], [
        ['TB', 'Angka keberhasilan pengobatan', 'SITB'],
        ['KIA', 'Cakupan K6', 'Register kohort ibu'],
        ['Imunisasi', 'IDL per desa', 'ASIK / laporan bulanan'],
        ['PTM', 'Skrining hipertensi usia ≥15', 'Posbindu'],
      ]),
      S.skills('Alat', { 'Statistik': ['R', 'Stata', 'SPSS'], 'Spasial': ['QGIS'], 'Visual': ['Looker Studio', 'Excel PivotTable'] }),
      S.cred('Pelatihan', [cred('Surveilans epidemiologi dasar', 'Dinas Kesehatan Kota Makassar', 2025), cred('Data Analysis with R', 'Coursera', 2024)]),
    ],
  }),

  T('fisioterapi', K, 'Fisioterapi', 'klinis-teal', 'Gerak', 'Kasus rehabilitasi, protokol latihan, dan hasil terukur dengan skala standar.', {
    person: person('Bagas Prakoso, S.Ft., Ftr.', 'Fisioterapis, minat muskuloskeletal & olahraga', { univ: 'Universitas Muhammadiyah Surakarta', year: 'Lulus profesi 2026', loc: 'Solo', status: 'Terbuka untuk klinik fisioterapi olahraga' },
      'Fisioterapis yang menyukai kasus cedera olahraga. Saya mengukur kemajuan pasien dengan skala yang jelas, dan selalu memberi program latihan rumah yang bisa dikerjakan tanpa alat mahal.'),
    highlights: hl(['74', 'pasien ditangani'], ['6', 'stase profesi'], ['VAS 7→2', 'rata-rata kasus LBP'], ['1', 'tim futsal kampus didampingi']),
    sections: [
      S.proj('Kasus pilihan', [
        proj('Rehabilitasi pasca rekonstruksi ACL', 'Feb–Apr 2026', 'Fisioterapis profesi', 'Pemain futsal 22 tahun, minggu ke-6 pasca operasi. Program bertahap: penguatan quadriceps, latihan proprioseptif, lalu agility.', 'Single leg hop test simetri 88% pada minggu ke-16.', { specs: [['Skala', 'Lysholm 52 → 86'], ['Frekuensi', '3x seminggu']] }),
        proj('Nyeri punggung bawah pada pekerja garmen', 'Nov 2025', 'Ketua tim', 'Skrining ergonomi dan latihan McKenzie untuk 18 penjahit.', 'Skor VAS rata-rata turun dari 6,8 ke 2,4 dalam 4 minggu.'),
      ]),
      S.exp('Stase profesi', [
        exp('2026', 'Muskuloskeletal', 'RSO Prof. Dr. R. Soeharso', ['Manajemen pasca operasi lutut dan bahu.']),
        exp('2025', 'Neuromuskular', 'RSUD Dr. Moewardi', ['Latihan fungsional pasien stroke, terapi Bobath dasar.']),
        exp('2025', 'Pediatri', 'Klinik tumbuh kembang', ['Stimulasi motorik kasar anak dengan keterlambatan duduk.']),
      ]),
      S.cred('Sertifikasi', [cred('Kinesio Taping Dasar', 'Ikatan Fisioterapi Indonesia', 2025), cred('First Aid in Sport', 'PMI', 2024)]),
    ],
  }),

  T('tlm', K, 'Teknologi Laboratorium Medis', 'klinis-biru', 'Lab Presisi', 'Pemeriksaan yang dikuasai, kontrol mutu, dan riset laboratorium.', {
    person: person('Maria Goretti Seran, S.Tr.Kes.', 'Ahli Teknologi Laboratorium Medik', { univ: 'Poltekkes Kemenkes Kupang', year: 'Lulus 2025', loc: 'Kupang', status: 'Terbuka untuk laboratorium klinik & RS' },
      'ATLM yang teliti di pra-analitik, karena sebagian besar kesalahan laboratorium justru terjadi sebelum sampel masuk alat. Terbiasa dengan hematologi otomatis, kimia klinik, dan pemeriksaan malaria mikroskopis.'),
    highlights: hl(['1.200+', 'sampel diperiksa saat PKL'], ['3', 'alat hematologi dikuasai'], ['100%', 'lulus PME malaria'], ['3,65', 'IPK']),
    sections: [
      S.table('Pemeriksaan yang dikuasai', ['Bidang', 'Pemeriksaan', 'Metode/alat'], [
        ['Hematologi', 'Darah lengkap, LED', 'Penganalisis 5-diff, Westergren'],
        ['Kimia klinik', 'Glukosa, fungsi hati & ginjal', 'Fotometer semi-otomatis'],
        ['Parasitologi', 'Malaria, cacing', 'Mikroskopis sediaan tebal & tipis'],
        ['Imunoserologi', 'HBsAg, anti-HIV, Widal', 'Rapid test, aglutinasi'],
        ['Mikrobiologi', 'BTA', 'Pewarnaan Ziehl-Neelsen'],
      ]),
      S.exp('Praktik kerja lapangan', [
        exp('2025', 'Laboratorium patologi klinik', 'RSUD Prof. Dr. W. Z. Johannes', ['Pengambilan darah vena rawat inap tiap pagi, pemeriksaan cito IGD shift malam.', 'Mencatat kontrol mutu harian dan membaca grafik Levey-Jennings.']),
        exp('2024', 'Laboratorium puskesmas', 'Puskesmas Oesapa', ['Pemeriksaan malaria dan BTA untuk program, termasuk pengiriman sediaan uji silang.']),
      ]),
      S.proj('Riset', [
        proj('Pengaruh penundaan pemeriksaan terhadap kadar glukosa', '2025', 'Tugas akhir', 'Perbandingan sampel serum yang diperiksa 0, 2, dan 4 jam setelah pengambilan pada suhu ruang.', 'Rata-rata kadar turun 7,4% setelah 4 jam; rekomendasi pemisahan serum maksimal 1 jam.'),
      ]),
      S.cred('Sertifikasi', [cred('Pelatihan mikroskopis malaria', 'Dinas Kesehatan Provinsi NTT', 2024), cred('Biosafety laboratorium dasar', 'PATELKI', 2025)]),
    ],
  }),

  T('radiologi', K, 'Radiologi (Radiografer)', 'klinis-plum', 'Citra', 'Modalitas yang dikuasai, jumlah pemeriksaan, dan proteksi radiasi.', {
    person: person('Yohanes Wibisono, S.Tr.Rad.', 'Radiografer', { univ: 'Poltekkes Kemenkes Semarang', year: 'Lulus 2025', loc: 'Semarang', status: 'Mencari posisi radiografer RS' },
      'Radiografer yang nyaman di modalitas konvensional dan CT, dengan perhatian besar pada proteksi radiasi pasien anak. Terbiasa berkomunikasi singkat dan jelas agar pasien bisa diposisikan sekali jadi.'),
    highlights: hl(['820', 'pemeriksaan konvensional'], ['146', 'pemeriksaan CT scan'], ['4', 'modalitas dikuasai'], ['<2%', 'angka ulang foto']),
    sections: [
      S.table('Pengalaman per modalitas', ['Modalitas', 'Pemeriksaan tersering', 'Jumlah'], [
        ['Radiografi konvensional', 'Thorax PA, ekstremitas, BNO', '820'],
        ['CT scan', 'Kepala non-kontras, abdomen kontras', '146'],
        ['Fluoroskopi', 'Colon in loop, HSG', '22'],
        ['USG (asisten)', 'Abdomen', '35'],
      ]),
      S.exp('Praktik klinik', [
        exp('2025', 'Instalasi Radiologi', 'RSUP Dr. Kariadi', ['Rotasi CT malam hari; persiapan pasien kontras dan pemantauan reaksi.']),
        exp('2024', 'Instalasi Radiologi', 'RSUD Tugurejo', ['Pemeriksaan konvensional IGD dan bangsal dengan alat portable.']),
      ]),
      S.proj('Tugas akhir', [
        proj('Optimasi faktor eksposi thorax anak', '2025', 'Peneliti', 'Membandingkan kombinasi kV–mAs untuk thorax anak usia 1–5 tahun terhadap kualitas citra (penilaian 2 radiolog) dan estimasi dosis.', 'Dosis turun 22% tanpa penurunan nilai kualitas citra.'),
      ]),
      S.cred('Sertifikasi', [cred('Petugas Proteksi Radiasi (PPR) Medik Tingkat 2', 'BAPETEN', 2025), cred('Basic Life Support', 'PERKI', 2025)]),
    ],
  }),

  T('rmik', K, 'Rekam Medis & Informasi Kesehatan', 'metrik-baja', 'Rekam Rapi', 'Koding diagnosis, mutu rekam medis, dan transisi ke rekam medis elektronik.', {
    person: person('Siti Nurhaliza Rangkuti, A.Md.RMIK', 'Perekam medis & koder', { univ: 'Politeknik Kesehatan Medan', year: 'Lulus 2025', loc: 'Medan', status: 'Terbuka untuk unit rekam medis RS' },
      'Perekam medis yang teliti pada kelengkapan berkas dan ketepatan kode ICD-10/ICD-9-CM. Saat PKL saya membantu audit kelengkapan rekam medis rawat inap yang hasilnya dibahas di rapat komite medik.'),
    highlights: hl(['1.450', 'berkas dikoding'], ['94%', 'ketepatan kode (audit)'], ['600', 'berkas diaudit kelengkapan'], ['2', 'modul RME diuji coba']),
    sections: [
      S.proj('Proyek', [
        proj('Audit kelengkapan rekam medis rawat inap', 'Feb–Mar 2025', 'Mahasiswa PKL', 'Mengaudit 600 berkas dengan checklist 4 komponen: identifikasi, laporan penting, autentikasi, dan pencatatan yang baik.', 'Kelengkapan resume medis naik dari 71% ke 89% setelah umpan balik ke tiap SMF.'),
        proj('Uji coba modul pendaftaran RME', '2025', 'Penguji pengguna', 'Mencatat waktu pendaftaran pasien lama sebelum dan sesudah modul RME baru.', 'Waktu rata-rata turun dari 4 menit 10 detik ke 2 menit 35 detik.'),
      ]),
      S.table('Koding', ['Kasus', 'ICD-10', 'Tindakan', 'ICD-9-CM'], [
        ['Demam berdarah dengue', 'A91', '—', '—'],
        ['Fraktur shaft femur tertutup', 'S72.3', 'ORIF femur', '79.35'],
        ['Persalinan sesar atas indikasi', 'O82.9', 'Sectio caesarea', '74.1'],
      ], { note: 'Contoh latihan koding; bukan data pasien.' }),
      S.skills('Keahlian', { 'Klasifikasi': ['ICD-10', 'ICD-9-CM', 'INA-CBGs dasar'], 'Sistem': ['SIMRS', 'Excel'], 'Mutu': ['Analisis kuantitatif & kualitatif'] }),
      S.cred('Sertifikasi', [cred('Pelatihan koding INA-CBGs', 'PORMIKI', 2025)]),
    ],
  }),

  T('kedokteran-hewan', K, 'Kedokteran Hewan', 'lapangan-hutan', 'Klinik Ternak', 'Koasistensi hewan kecil, ternak, dan kesehatan masyarakat veteriner.', {
    person: person('drh. Putu Ayu Wirastini', 'Dokter hewan, minat ternak besar', { univ: 'Universitas Udayana', year: 'Lulus profesi 2026', loc: 'Denpasar', status: 'Terbuka untuk dinas peternakan atau perusahaan ternak' },
      'Dokter hewan yang lebih sering ditemui di kandang daripada di ruang praktik. Selama koasistensi saya menangani pemeriksaan kebuntingan sapi bali dan membantu pengambilan sampel saat pengendalian penyakit mulut dan kuku.'),
    highlights: hl(['230', 'sapi diperiksa kebuntingan'], ['85', 'kasus hewan kecil'], ['6', 'bagian koasistensi'], ['1', 'riset reproduksi sapi bali']),
    sections: [
      S.exp('Koasistensi', [
        exp('2026', 'Reproduksi & obstetri', 'UPTD Pembibitan Sapi Bali', ['Palpasi rektal untuk diagnosis kebuntingan, inseminasi buatan dengan supervisi.']),
        exp('2025', 'Klinik hewan kecil', 'Rumah sakit hewan pendidikan', ['Vaksinasi, sterilisasi kucing, penanganan scabies dan diare parvovirus.']),
        exp('2025', 'Kesmavet', 'Rumah potong hewan', ['Pemeriksaan ante-mortem dan post-mortem; pencatatan temuan cacing hati.']),
      ]),
      S.table('Catatan lapangan', ['Kegiatan', 'Lokasi', 'Jumlah'], [
        ['Pemeriksaan kebuntingan', 'Kab. Tabanan', '230 ekor'],
        ['Vaksinasi rabies', 'Kota Denpasar', '410 anjing'],
        ['Pengambilan sampel PMK', 'Kab. Badung', '96 sampel'],
      ]),
      S.proj('Riset', [
        proj('Angka kebuntingan pertama IB pada sapi bali', '2025', 'Skripsi', 'Analisis catatan IB 2 tahun di 3 kelompok ternak, membandingkan waktu IB terhadap deteksi birahi.', 'IB 12–18 jam setelah birahi memberi angka kebuntingan 64% vs 47%.'),
      ]),
      S.cred('Sertifikasi', [cred('Inseminator', 'Dinas Peternakan Provinsi Bali', 2025)]),
    ],
  }),

  T('k3', K, 'Keselamatan & Kesehatan Kerja', 'swiss-jingga', 'Nol Insiden', 'Identifikasi bahaya, inspeksi, dan program K3 yang terukur.', {
    person: person('Andi Muhammad Fajar, S.K.M.', 'Praktisi K3', { univ: 'Universitas Hasanuddin', year: 'Lulus 2025', loc: 'Makassar', status: 'Terbuka untuk HSE officer' },
      'Lulusan K3 dengan pengalaman magang di proyek konstruksi gedung dan pabrik semen. Saya terbiasa turun ke lapangan pagi hari untuk toolbox meeting, lalu menutup hari dengan laporan inspeksi yang bisa langsung ditindaklanjuti.'),
    highlights: hl(['48', 'inspeksi lapangan'], ['126', 'temuan bahaya dicatat'], ['92%', 'temuan ditutup tepat waktu'], ['0', 'kecelakaan hilang waktu selama magang']),
    sections: [
      S.exp('Pengalaman', [
        exp('Jun–Agu 2025', 'Magang HSE', 'Kontraktor gedung bertingkat, Makassar', ['Toolbox meeting harian untuk 60–80 pekerja; inspeksi perancah dan APD kerja di ketinggian.', 'Menyusun JSA untuk pekerjaan pengecoran pelat lantai.']),
        exp('Jan–Feb 2025', 'Kerja praktik', 'Pabrik semen, Pangkep', ['Pengukuran kebisingan di area finish mill dan rekomendasi zona wajib pelindung telinga.']),
      ]),
      S.table('Penilaian risiko (contoh HIRADC)', ['Aktivitas', 'Bahaya', 'Risiko awal', 'Pengendalian', 'Risiko sisa'], [
        ['Bekerja di ketinggian', 'Jatuh', 'Tinggi', 'Full body harness, guard rail', 'Rendah'],
        ['Pemotongan besi', 'Serpihan, bising', 'Sedang', 'Kacamata, earplug, jadwal rotasi', 'Rendah'],
        ['Pengangkatan material', 'Beban jatuh', 'Tinggi', 'Rigger bersertifikat, area steril', 'Sedang'],
      ]),
      S.cred('Sertifikasi', [cred('Ahli K3 Umum', 'Kemnaker RI', 2025), cred('Basic Fire Fighting', 'Damkar Kota Makassar', 2024), cred('First Aid', 'PMI', 2024)]),
    ],
  }),
];
