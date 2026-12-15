import { T, person, hl, exp, proj, cred, pub, S } from './_helpers.js';

const K = 'mipa';

export default [
  T('oseanografi', K, 'Oseanografi', 'lapangan-laut', 'Arus', 'Pengukuran laut, data satelit, dan pemodelan.', {
    person: person('Dimas Bagaskara, S.T.', 'Oseanograf', { univ: 'Institut Teknologi Bandung', year: 'Lulus 2025', loc: 'Bandung', status: 'Terbuka untuk riset kelautan atau konsultan' },
      'Saya membaca laut dari angka: suhu permukaan dari satelit, arus dari ADCP, dan pasang surut dari stasiun pengamatan. Tugas akhir saya memetakan upwelling musiman di selatan Jawa.'),
    highlights: hl(['10 tahun', 'data satelit dianalisis'], ['3', 'pelayaran survei'], ['ADCP', 'pengukuran arus'], ['1', 'publikasi']),
    sections: [
      S.proj('Riset', [proj('Upwelling musiman di selatan Jawa', '2024', 'Tugas akhir', 'Anomali suhu permukaan dan klorofil-a dari satelit 2014–2023, dikaitkan dengan angin muson.', 'Upwelling terkuat Agustus–September; lokasi tangkapan ikan pelagis bergeser mengikuti.', { specs: [['Data', 'SST, klorofil-a, angin reanalisis'], ['Alat', 'Python (xarray), Ocean Data View']] })]),
      S.exp('Survei', [exp('2023–2024', 'Anggota tim survei', 'Pelayaran riset kampus', ['Pengukuran CTD dan ADCP di 3 pelayaran Selat Sunda.'])]),
      S.pub('Publikasi', [pub('Bagaskara D, dkk. Variabilitas upwelling di selatan Jawa dari data satelit.', 'Jurnal ilmu kelautan', 2025)]),
    ],
  }),

  T('fisika-medis', K, 'Fisika Medis', 'klinis-langit', 'Dosis', 'Dosimetri, jaminan mutu alat radiasi, dan proteksi.', {
    person: person('Nur Aini Safitri, S.Si.', 'Fisikawan medis muda', { univ: 'Universitas Diponegoro', year: 'Lulus 2025', loc: 'Semarang', status: 'Terbuka untuk fisikawan medis rumah sakit' },
      'Saya memastikan dosis radiasi yang diterima pasien sesuai rencana dan seaman mungkin. Magang di instalasi radioterapi membuat saya terbiasa dengan pengukuran pagi hari sebelum pasien pertama datang.'),
    highlights: hl(['±2%', 'toleransi QA output linac'], ['84', 'pengukuran QA harian'], ['TLD', 'dosimetri'], ['PPR', 'pelatihan proteksi']),
    sections: [
      S.exp('Magang', [exp('2024', 'Magang fisika medis', 'Instalasi radioterapi rumah sakit', ['QA harian output dan kesesuaian lapangan linac.', 'Membantu verifikasi rencana penyinaran dengan fantom.'])]),
      S.proj('Penelitian', [proj('Dosis permukaan pada pemeriksaan CT kepala anak', '2024', 'Skripsi', 'Pengukuran dengan TLD pada fantom dan perbandingan protokol.', 'Protokol khusus anak menurunkan dosis permukaan 36% dengan citra tetap diagnostik.')]),
      S.cred('Pelatihan', [cred('Petugas proteksi radiasi bidang medik (pelatihan)', 'Lembaga diklat', 2024)]),
    ],
  }),

  T('kimia-terapan', K, 'Kimia Terapan / Kimia Industri', 'metrik-baja', 'Proses', 'Analisis industri, pengendalian mutu, dan perbaikan proses.', {
    person: person('Rudi Hartono, S.Tr.', 'Analis kimia industri', { univ: 'Politeknik AKA Bogor', year: 'Lulus 2025', loc: 'Bogor', status: 'Terbuka untuk QC atau analis laboratorium industri' },
      'Saya bekerja di laboratorium pabrik yang hasilnya ditunggu operator produksi. Kecepatan penting, tapi ketelitian lebih penting: satu angka salah bisa menahan satu tangki produk.'),
    highlights: hl(['2.400', 'sampel dianalisis'], ['−35%', 'waktu analisis titrasi'], ['ISO 17025', 'pelatihan'], ['GC & HPLC', 'instrumen']),
    sections: [
      S.exp('Magang', [exp('2024', 'Analis QC magang', 'Pabrik bahan kimia rumah tangga', ['Analisis bahan baku dan produk jadi: kadar zat aktif, pH, viskositas.', 'Memvalidasi titrasi otomatis yang memangkas waktu analisis 35%.'])]),
      S.table('Validasi titrasi otomatis', ['Parameter', 'Hasil', 'Syarat'], [
        ['Presisi', 'RSD 0,4%', '≤ 2%'],
        ['Akurasi', '99,2%', '98–102%'],
        ['Waktu per sampel', '6 menit', '—'],
      ]),
      S.cred('Pelatihan', [cred('ISO/IEC 17025', 'Lembaga pelatihan mutu', 2024), cred('Kromatografi gas dasar', 'Vendor instrumen', 2024)]),
    ],
  }),

  T('matematika-terapan', K, 'Matematika Komputasi / Terapan', 'swiss-hijau', 'Optimasi', 'Model matematika dan algoritma untuk masalah nyata.', {
    person: person('Kevin Hartanto Wijaya, S.Mat.', 'Analis riset operasi', { univ: 'Universitas Brawijaya', year: 'Lulus 2025', loc: 'Malang', status: 'Terbuka untuk operations research atau data analyst' },
      'Saya menerjemahkan masalah sehari-hari menjadi model optimasi: rute truk sampah, jadwal perawat, dan penempatan gudang. Model yang baik bagi saya adalah model yang dipahami orang yang memakainya.'),
    highlights: hl(['−18%', 'jarak tempuh truk sampah'], ['42', 'titik TPS dioptimasi'], ['MILP', 'model'], ['Python', 'OR-Tools']),
    sections: [
      S.proj('Proyek', [proj('Rute pengangkutan sampah kota', '2024', 'Skripsi', 'Capacitated vehicle routing problem untuk 42 TPS dan 6 truk, diselesaikan dengan heuristik dan pembanding solver.', 'Total jarak turun 18% dibanding rute yang berlaku.', { specs: [['Model', 'CVRP'], ['Alat', 'Python, OR-Tools']] })]),
      S.table('Perbandingan rute', ['Metode', 'Jarak total', 'Waktu hitung'], [
        ['Rute eksisting', '186 km', '—'],
        ['Heuristik savings', '161 km', '< 1 s'],
        ['Solver + pencarian lokal', '152 km', '40 s'],
      ]),
    ],
  }),
];
