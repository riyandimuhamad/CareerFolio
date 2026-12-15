import { T, person, hl, exp, proj, cred, S } from './_helpers.js';

const K = 'komputer';

export default [
  T('informatika', K, 'Informatika / Ilmu Komputer', 'terminal-malam', 'Commit', 'Repositori, proyek perangkat lunak, dan kontribusi yang bisa diperiksa.', {
    person: person('Rafi Pratama Putra, S.Kom.', 'Software engineer, backend', { univ: 'Universitas Brawijaya', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk backend engineer', links: [{ label: 'github.com/rafipratama', href: '#' }, { label: 'linkedin.com/in/rafi-pratama', href: '#' }] },
      'Saya membangun layanan backend yang membosankan dalam arti baik: jarang mati, mudah dibaca, dan punya tes. Proyek terbaik saya dipakai koperasi kampus untuk ribuan transaksi tiap bulan.'),
    highlights: hl(['4.200', 'transaksi/bulan di sistem koperasi'], ['87%', 'cakupan tes'], ['p95 180 ms', 'latensi API'], ['12', 'kontribusi open source']),
    sections: [
      S.proj('Proyek', [
        proj('kopma-pos', '2024', 'Backend lead', 'Sistem kasir dan stok untuk koperasi mahasiswa dengan 3 gerai. Sinkronisasi offline saat internet putus, laporan harian otomatis.', 'Dipakai sejak Maret 2024; selisih stok bulanan turun dari 4% ke 0,6%.', { tags: ['Go', 'PostgreSQL', 'Redis', 'Docker'], specs: [['Pengguna', '14 kasir'], ['Rilis', '22 versi']] }),
        proj('antre-klinik', '2023', 'Full-stack', 'Antrean online klinik pratama dengan notifikasi WhatsApp saat giliran tinggal 3 nomor.', 'Waktu tunggu di ruang tunggu rata-rata turun 35 menit.', { tags: ['Laravel', 'MySQL', 'Vue'] }),
        proj('Deteksi plagiarisme kode tugas', '2024', 'Skripsi', 'Perbandingan token dan AST untuk tugas pemrograman Python dengan pengujian terhadap 1.300 pasang kode.', 'F1-score 0,91, lebih baik dari pendekatan berbasis teks.', { tags: ['Python', 'AST', 'scikit-learn'] }),
      ]),
      S.exp('Pengalaman', [
        exp('Jul–Des 2024', 'Backend engineer intern', 'Startup logistik, Jakarta', ['Membuat layanan pelacakan paket dengan antrean pesan; menurunkan beban database utama 40%.', 'Menulis tes integrasi untuk 18 endpoint lama.']),
        exp('2023–2024', 'Asisten praktikum Basis Data', 'Fakultas Ilmu Komputer', ['Membimbing 3 kelas; menyusun soal SQL berbasis studi kasus nyata.']),
      ]),
      S.skills('Teknologi', { Bahasa: ['Go', 'TypeScript', 'Python', 'SQL'], Infrastruktur: ['Docker', 'GitHub Actions', 'Nginx'], Data: ['PostgreSQL', 'Redis'] }),
    ],
  }),

  T('sistem-informasi', K, 'Sistem Informasi', 'metrik-navy', 'Proses Bisnis', 'Analisis kebutuhan, proses bisnis, dan sistem yang dipakai pengguna.', {
    person: person('Dewi Kartika Sari, S.Kom.', 'Business analyst / system analyst', { univ: 'Institut Teknologi Sepuluh Nopember', year: 'Lulus 2025', loc: 'Surabaya', status: 'Terbuka untuk business analyst' },
      'Saya menjembatani orang yang paham bisnis dan orang yang menulis kode. Pekerjaan saya dimulai dari wawancara pengguna dan diagram proses, lalu berakhir saat sistem benar-benar dipakai.'),
    highlights: hl(['3', 'sistem diimplementasikan'], ['−60%', 'waktu rekap laporan'], ['42', 'user story ditulis'], ['PSM I', 'Scrum']),
    sections: [
      S.proj('Proyek', [
        proj('Digitalisasi pengadaan barang fakultas', '2024', 'Business analyst', 'Pemetaan proses as-is dan to-be dengan BPMN, penyusunan kebutuhan, dan UAT bersama staf keuangan.', 'Waktu persetujuan pengadaan dari 9 hari menjadi 3 hari.', { specs: [['Artefak', 'BPMN, user story, UAT script'], ['Pengguna', '26 staf']] }),
        proj('Dasbor penjualan UMKM batik', '2023', 'Analis & pengembang', 'Integrasi catatan penjualan dari marketplace ke satu lembar kerja dan dasbor.', 'Rekap bulanan dari 2 hari menjadi 20 menit.'),
      ]),
      S.table('Analisis kebutuhan (cuplikan)', ['ID', 'Kebutuhan', 'Prioritas'], [
        ['F-03', 'Pemohon melihat status pengadaan secara langsung', 'Must'],
        ['F-07', 'Kepala unit menyetujui lewat ponsel', 'Must'],
        ['F-12', 'Ekspor laporan ke format SPJ', 'Should'],
      ]),
      S.cred('Sertifikasi', [cred('Professional Scrum Master I', 'Scrum.org', 2024), cred('Google Data Analytics', 'Google', 2023)]),
      S.skills('Keahlian', { Analisis: ['BPMN', 'UML', 'Wawancara pengguna'], Alat: ['Jira', 'Figma', 'SQL', 'Power BI'] }),
    ],
  }),

  T('sains-data', K, 'Sains Data', 'terminal-terang', 'Notebook', 'Analisis, model, dan dampak bisnis dengan metrik jujur.', {
    person: person('Bayu Anggara, S.Si.', 'Data scientist muda', { univ: 'Institut Teknologi Sumatera', year: 'Lulus 2025', loc: 'Lampung', status: 'Terbuka untuk data analyst / scientist', links: [{ label: 'github.com/bayuanggara', href: '#' }, { label: 'linkedin.com/in/bayu-anggara', href: '#' }] },
      'Saya lebih bangga pada model sederhana yang dipakai daripada model rumit yang hanya ada di notebook. Setiap proyek saya tulis dengan baseline, metrik yang jelas, dan batasannya.'),
    highlights: hl(['MAPE 8,4%', 'peramalan permintaan'], ['0,87', 'AUC model churn'], ['3', 'dasbor produksi'], ['Top 5%', 'kompetisi data nasional']),
    sections: [
      S.proj('Proyek', [
        proj('Peramalan permintaan beras grosir', '2024', 'Skripsi', 'Perbandingan SARIMA, Prophet, dan LightGBM untuk 38 SKU dengan variabel hari raya dan harga.', 'LightGBM terbaik dengan MAPE 8,4% vs baseline 15,1%.', { tags: ['Python', 'LightGBM', 'Prophet'], specs: [['Data', '3 tahun, harian'], ['Validasi', 'Rolling origin']] }),
        proj('Prediksi churn pelanggan internet', '2024', 'Magang', 'Feature engineering dari log pemakaian dan tiket keluhan; model dikalibrasi dan dijelaskan dengan SHAP.', 'Kampanye retensi ke 10% teratas menahan 31% pelanggan berisiko.', { tags: ['SQL', 'XGBoost', 'SHAP'] }),
      ]),
      S.table('Perbandingan model', ['Model', 'MAPE', 'Waktu latih'], [
        ['Naive musiman', '15,1%', '<1 s'],
        ['SARIMA', '11,7%', '4 menit'],
        ['Prophet', '10,9%', '1 menit'],
        ['LightGBM', '8,4%', '40 s'],
      ]),
      S.skills('Teknologi', { Bahasa: ['Python', 'SQL', 'R'], ML: ['scikit-learn', 'LightGBM', 'PyTorch dasar'], Visual: ['Looker Studio', 'Matplotlib'] }),
    ],
  }),

  T('teknik-komputer', K, 'Teknik Komputer', 'terminal-kuning', 'Firmware', 'Sistem tertanam, IoT, dan perangkat keras yang diuji.', {
    person: person('Gilang Ramadhan, S.T.', 'Embedded systems engineer', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk embedded/firmware engineer' },
      'Saya menulis firmware yang hemat baterai dan tidak hang di jam tiga pagi. Proyek utama saya adalah node sensor banjir bertenaga surya yang sudah bertahan satu musim hujan.'),
    highlights: hl(['9 bulan', 'node sensor beroperasi'], ['42 µA', 'arus tidur rata-rata'], ['LoRa 3,8 km', 'jangkauan terjauh'], ['6', 'node terpasang']),
    sections: [
      S.proj('Proyek', [
        proj('Node pemantau tinggi muka air', '2024', 'Tugas akhir', 'Sensor ultrasonik tahan air, STM32 dengan mode deep sleep, LoRa ke gateway kelurahan, peringatan lewat SMS.', 'Bertahan 9 bulan tanpa ganti baterai; peringatan dini 25 menit sebelum air masuk jalan.', { tags: ['STM32', 'LoRa', 'FreeRTOS', 'KiCad'], specs: [['Daya', 'Panel 5 Wp + Li-ion 6.000 mAh'], ['Interval', '5 menit, 1 menit saat siaga']] }),
        proj('Akselerator CNN kecil di FPGA', '2023', 'Riset lab', 'Konvolusi 3×3 terkuantisasi 8-bit di FPGA untuk klasifikasi digit.', 'Latensi 1,2 ms per gambar pada 50 MHz.', { tags: ['Verilog', 'Vivado'] }),
      ]),
      S.exp('Pengalaman', [exp('Jul–Sep 2024', 'Firmware engineer intern', 'Produsen perangkat IoT, Bandung', ['Porting driver sensor ke Zephyr RTOS dan menulis tes hardware-in-the-loop.'])]),
      S.skills('Teknologi', { Bahasa: ['C', 'C++', 'Verilog', 'Python'], Perangkat: ['STM32', 'ESP32', 'FPGA'], Alat: ['Osiloskop', 'Logic analyzer', 'KiCad'] }),
    ],
  }),

  T('keamanan-siber', K, 'Rekayasa Keamanan Siber', 'terminal-ungu', 'Temuan', 'Pengujian keamanan, CTF, dan laporan kerentanan yang bertanggung jawab.', {
    person: person('Aditya Nugroho, S.Tr.Kom.', 'Security engineer muda', { univ: 'Politeknik Siber dan Sandi Negara', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk SOC analyst atau penetration tester' },
      'Saya belajar keamanan dari kompetisi CTF dan laporan kerentanan yang diterima pengembangnya. Semua pengujian saya lakukan dengan izin tertulis dan saya tulis laporannya agar bisa langsung diperbaiki.'),
    highlights: hl(['7', 'kerentanan dilaporkan & diperbaiki'], ['Top 10', 'CTF nasional mahasiswa'], ['eJPT', 'sertifikasi'], ['1.200', 'alert SOC ditriase']),
    sections: [
      S.proj('Pekerjaan', [
        proj('Pengujian penetrasi aplikasi akademik kampus', '2024', 'Penguji (dengan izin)', 'Pengujian kotak abu-abu sesuai OWASP WSTG pada portal akademik dan API ponsel.', '7 temuan (2 tinggi) diperbaiki tim TI dalam 3 minggu; uji ulang lulus.', { tags: ['Burp Suite', 'OWASP WSTG'] }),
        proj('Deteksi anomali login dengan log SIEM', '2024', 'Skripsi', 'Aturan korelasi dan model isolation forest untuk login dari lokasi tak lazim.', 'Mengurangi false positive 46% dibanding aturan statis.', { tags: ['Wazuh', 'Elastic', 'Python'] }),
      ]),
      S.table('Ringkasan temuan (disamarkan)', ['ID', 'Kategori', 'Tingkat', 'Status'], [
        ['V-01', 'IDOR pada unduhan transkrip', 'Tinggi', 'Diperbaiki'],
        ['V-02', 'Token sesi tidak kedaluwarsa', 'Tinggi', 'Diperbaiki'],
        ['V-05', 'Header keamanan kurang', 'Rendah', 'Diperbaiki'],
      ], { note: 'Detail teknis hanya dibagikan kepada pemilik sistem.' }),
      S.exp('Pengalaman', [exp('Jul–Des 2024', 'SOC analyst intern', 'Penyedia layanan keamanan terkelola', ['Triase 1.200 alert, menulis 14 playbook respons insiden tingkat 1.'])]),
      S.cred('Sertifikasi', [cred('eLearnSecurity Junior Penetration Tester', 'INE', 2024), cred('CompTIA Security+', 'CompTIA', 2025)]),
    ],
  }),
];
