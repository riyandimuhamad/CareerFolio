import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'komputer';

export default [
  T('teknologi-informasi', K, 'Teknologi Informasi', 'terminal-biru', 'Uptime', 'Infrastruktur, cloud, dan operasional sistem.', {
    person: person('Ilham Akbar, S.Kom.', 'Cloud / DevOps engineer', { univ: 'Universitas Gunadarma', year: 'Lulus 2025', loc: 'Depok', status: 'Terbuka untuk DevOps atau SRE' },
      'Saya mengurus server agar aplikasi orang lain tetap hidup. Proyek terbaik saya memindahkan aplikasi kampus ke kontainer dengan pemantauan, sehingga tim tahu ada masalah sebelum mahasiswa mengeluh.'),
    highlights: hl(['99,95%', 'uptime 6 bulan'], ['−58%', 'biaya server bulanan'], ['12 menit', 'rata-rata waktu pulih'], ['AWS SAA', 'sertifikasi']),
    sections: [
      S.proj('Proyek', [
        proj('Migrasi portal kampus ke kontainer', '2024', 'DevOps magang', 'Dockerisasi 4 layanan, pipeline CI/CD, dan pemantauan dengan alert ke grup tim.', 'Rilis dari 2 jam menjadi 8 menit; uptime 99,95% selama 6 bulan.', { tags: ['Docker', 'GitHub Actions', 'Prometheus', 'Grafana'] }),
        proj('Backup otomatis basis data', '2023', 'Proyek mandiri', 'Backup terenkripsi harian ke object storage dengan uji pemulihan bulanan.', 'Pemulihan teruji dalam 12 menit.', { tags: ['Bash', 'PostgreSQL', 'S3'] }),
      ]),
      S.cred('Sertifikasi', [cred('AWS Certified Solutions Architect – Associate', 'Amazon Web Services', 2024), cred('Linux Essentials', 'Linux Professional Institute', 2023)]),
    ],
  }),

  T('rekayasa-perangkat-lunak', K, 'Rekayasa Perangkat Lunak', 'terminal-ungu', 'Rilis', 'Aplikasi mobile dan web dengan proses rekayasa yang rapi.', {
    person: person('Tasya Amelia Putri, S.Kom.', 'Mobile developer', { univ: 'Institut Teknologi Telkom Purwokerto', year: 'Lulus 2025', loc: 'Purwokerto', status: 'Terbuka untuk mobile engineer', links: [{ label: 'github.com/tasyaamelia', href: '#' }, { label: 'linkedin.com/in/tasya-amelia', href: '#' }] },
      'Saya membuat aplikasi Android yang tetap jalan di ponsel murah dan sinyal lemah. Aplikasi pencatatan posyandu buatan tim kami kini dipakai kader di 14 posyandu.'),
    highlights: hl(['14', 'posyandu memakai aplikasi'], ['4,7', 'rating pengguna internal'], ['82%', 'cakupan tes unit'], ['Offline-first', 'arsitektur']),
    sections: [
      S.proj('Proyek', [
        proj('Catatan posyandu offline', '2024', 'Lead Android', 'Pencatatan penimbangan balita yang tetap bisa dipakai tanpa sinyal, sinkron saat terhubung, dan grafik KMS otomatis.', 'Dipakai 14 posyandu; waktu rekap bulanan kader turun dari 2 hari ke 1 jam.', { tags: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager'] }),
        proj('Aplikasi antrean fotokopi kampus', '2023', 'Full-stack', 'Unggah berkas dan ambil nomor antrean dari ponsel.', '600 pengguna di bulan pertama.', { tags: ['Flutter', 'Firebase'] }),
      ]),
      S.exp('Magang', [exp('2024', 'Android developer intern', 'Perusahaan teknologi kesehatan', ['Memperbaiki 40 bug dan menulis tes UI untuk alur pendaftaran.'])]),
      S.cred('Sertifikasi', [cred('Associate Android Developer', 'Google', 2024)]),
    ],
  }),

  T('kecerdasan-artifisial', K, 'Kecerdasan Artifisial', 'terminal-malam', 'Model', 'Model ML yang dievaluasi jujur dan siap dipakai.', {
    person: person('Rizky Maulana Ibrahim, S.Kom.', 'Machine learning engineer', { univ: 'Universitas Indonesia', year: 'Lulus 2025', loc: 'Jakarta', status: 'Terbuka untuk ML engineer', links: [{ label: 'github.com/rizkymaulana', href: '#' }, { label: 'linkedin.com/in/rizky-maulana', href: '#' }] },
      'Saya melatih model untuk bahasa Indonesia sehari-hari yang penuh singkatan dan campur bahasa daerah. Saya selalu menulis batasan model sama jelasnya dengan akurasinya.'),
    highlights: hl(['F1 0,88', 'klasifikasi keluhan'], ['24.000', 'kalimat dianotasi'], ['48 ms', 'latensi inferensi CPU'], ['1', 'publikasi']),
    sections: [
      S.proj('Proyek', [
        proj('Klasifikasi keluhan layanan publik', '2024', 'Skripsi', 'Fine-tuning model bahasa Indonesia pada 24.000 laporan warga, 12 kategori dinas.', 'Macro-F1 0,88; kategori dengan data sedikit tetap dilaporkan terpisah.', { tags: ['PyTorch', 'Transformers', 'Label Studio'], specs: [['Baseline', 'TF-IDF + LR, F1 0,79'], ['Batasan', 'Teks campur bahasa daerah turun ke F1 0,71']] }),
        proj('Kuantisasi model untuk server kecil', '2024', 'Riset lab', 'Distilasi dan kuantisasi 8-bit untuk inferensi di CPU.', 'Latensi turun dari 310 ms ke 48 ms dengan penurunan F1 0,02.', { tags: ['ONNX Runtime', 'Python'] }),
      ]),
      S.pub('Publikasi', [pub('Ibrahim RM, dkk. Klasifikasi laporan warga berbahasa Indonesia informal.', 'Konferensi nasional ilmu komputer', 2025)]),
    ],
  }),

  T('jaringan-komputer', K, 'Teknik / Administrasi Jaringan Komputer', 'terminal-kuning', 'Topologi', 'Instalasi jaringan, keamanan, dan pemeliharaan infrastruktur.', {
    person: person('Andre Saputra, A.Md.Kom.', 'Network engineer', { univ: 'Politeknik Negeri Padang', year: 'Lulus 2025', loc: 'Padang', status: 'Terbuka untuk network engineer atau NOC' },
      'Saya menata ulang jaringan sekolah yang kabelnya tak berlabel dan Wi-Fi-nya putus setiap jam istirahat. Sekarang ada VLAN, dokumentasi, dan grafik pemakaian yang bisa dibaca kepala sekolah.'),
    highlights: hl(['3', 'sekolah dibenahi jaringannya'], ['−90%', 'keluhan putus Wi-Fi'], ['CCNA', 'sertifikasi Cisco'], ['MTCNA', 'sertifikasi MikroTik']),
    sections: [
      S.proj('Proyek', [proj('Penataan jaringan SMK 1.200 siswa', '2024', 'Tugas akhir', 'Segmentasi VLAN, manajemen bandwidth per kelas, hotspot dengan login, dan dokumentasi port.', 'Keluhan putus koneksi turun 90%; 18 titik akses dipantau terpusat.', { tags: ['MikroTik', 'Cisco', 'Zabbix'] })]),
      S.exp('Magang', [exp('2024', 'NOC magang', 'Penyedia layanan internet daerah', ['Pemantauan link, penanganan tiket gangguan, dan konfigurasi CPE pelanggan.'])]),
      S.cred('Sertifikasi', [cred('Cisco Certified Network Associate', 'Cisco', 2024), cred('MikroTik Certified Network Associate', 'MikroTik', 2023)]),
    ],
  }),

  T('teknologi-game', K, 'Teknologi Game / Pengembangan Gim', 'studio-ungu', 'Level', 'Gim yang dirilis, peran dalam tim, dan proses desain.', {
    person: person('Daffa Arkananta, S.Kom.', 'Game programmer', { univ: 'Universitas Multimedia Nusantara', year: 'Lulus 2025', loc: 'Tangerang', status: 'Terbuka untuk game programmer atau gameplay engineer' },
      'Saya menulis sistem gameplay yang terasa responsif di tangan pemain. Gim tugas akhir tim kami tentang mengantar surat di kota kecil sudah dirilis di toko daring dan dimainkan ribuan orang.'),
    sections: [
      S.works('Gim', [
        { title: 'Pos Sore', year: 2025, medium: 'Gim santai PC, Unity', place: 'Rilis di toko gim daring', note: '8.400 unduhan; ulasan positif 91%.', role: 'Gameplay programmer' },
        { title: 'Lari Lumbung', year: 2024, medium: 'Gim jam 48 jam', place: 'Kompetisi game jam nasional', note: 'Juara favorit juri.', role: 'Programmer & level designer' },
        { title: 'Simulasi pemadam kebakaran VR', year: 2024, medium: 'VR, Unity', place: 'Proyek kolaborasi BPBD (magang)', role: 'Programmer interaksi' },
      ]),
      S.skills('Teknologi', { Engine: ['Unity (C#)', 'Godot'], Sistem: ['State machine', 'Fisika gameplay', 'Optimasi mobile'], Tim: ['Git LFS', 'Trello'] }),
    ],
  }),

  T('manajemen-informatika', K, 'Manajemen Informatika (D3)', 'metrik-teal', 'Sistem Kantor', 'Sistem informasi administrasi dan dukungan TI.', {
    person: person('Putri Nabila, A.Md.Kom.', 'Programmer & staf IT support', { univ: 'Politeknik Negeri Sriwijaya', year: 'Lulus 2025', loc: 'Palembang', status: 'Terbuka untuk IT support atau programmer junior' },
      'Saya membuat aplikasi kecil yang langsung meringankan pekerjaan kantor: surat masuk, inventaris barang, dan presensi. Saya juga yang dipanggil saat printer tidak mau mencetak.'),
    highlights: hl(['3', 'aplikasi kantor dibuat'], ['1.800', 'surat terarsip digital'], ['−70%', 'waktu cari surat'], ['MOS', 'sertifikasi Excel']),
    sections: [
      S.proj('Proyek', [proj('Aplikasi arsip surat kelurahan', '2024', 'Tugas akhir', 'Pencatatan surat masuk/keluar, disposisi, dan pencarian cepat.', '1.800 surat terarsip; waktu pencarian dari 15 menit menjadi kurang dari 5 menit.', { tags: ['PHP', 'CodeIgniter', 'MySQL'] })]),
      S.exp('Magang', [exp('2024', 'IT support magang', 'Kantor dinas pemerintah daerah', ['Instalasi perangkat, pemeliharaan jaringan kantor, dan pelatihan pegawai.'])]),
      S.cred('Sertifikasi', [cred('Microsoft Office Specialist Excel', 'Microsoft', 2024)]),
    ],
  }),

  T('bioinformatika', K, 'Bioinformatika', 'akademik-biru', 'Sekuens', 'Analisis data biologis, pipeline genomik, dan riset.', {
    person: person('Hanifah Zahra, S.Si.', 'Bioinformatician', { univ: 'Institut Pertanian Bogor', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk analis genomik atau asisten peneliti' },
      'Saya menulis pipeline yang mengubah jutaan bacaan sekuens menjadi daftar varian yang bisa dibaca peneliti. Pekerjaan saya ada di persimpangan biologi dan kode.'),
    highlights: hl(['96', 'sampel diproses'], ['1', 'pipeline Snakemake'], ['14 jam → 3 jam', 'waktu analisis'], ['1', 'publikasi']),
    sections: [
      S.proj('Proyek', [proj('Pipeline analisis varian genom padi', '2024', 'Skripsi', 'Kontrol kualitas, pemetaan bacaan, pemanggilan varian, dan anotasi untuk 96 aksesi padi lokal.', 'Waktu analisis turun dari 14 jam ke 3 jam dengan paralelisasi.', { tags: ['Snakemake', 'BWA', 'GATK', 'Python'] })]),
      S.pub('Publikasi', [pub('Zahra H, dkk. Keragaman genetik padi lokal berdasarkan SNP genom.', 'Jurnal bioinformatika Indonesia', 2025)]),
      S.skills('Keahlian', { Analisis: ['NGS', 'Pemanggilan varian', 'Filogenetik'], Komputasi: ['Python', 'R', 'Linux/HPC'] }),
    ],
  }),
];
