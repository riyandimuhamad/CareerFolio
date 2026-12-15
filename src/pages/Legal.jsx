import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import { SITE } from '../lib/site';
import { EXTRA_REVISION_PRICE, formatRupiah } from '../data/catalog';

const UPDATED = '15 Desember 2026';

const PRIVASI = {
  title: 'Kebijakan Privasi',
  intro: 'Kebijakan ini menjelaskan data apa yang kami kumpulkan saat kamu memesan portofolio di CareerFolio, untuk apa, dan bagaimana kamu bisa meminta perubahan atau penghapusan. Pemrosesan data mengikuti Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).',
  sections: [
    ['Data yang kami kumpulkan', [
      'Data pesanan yang kamu isi sendiri: nama, email, nomor WhatsApp, universitas, jurusan, tahun angkatan, bio, isi khusus jurusan (misalnya pengalaman, proyek, sertifikasi), tautan LinkedIn, dan tautan folder berkas bila kamu memberikannya.',
      'Statistik kunjungan anonim: jenis halaman yang dibuka (beranda, katalog, preview, form) dan template yang dilihat. Kami tidak memakai cookie pelacak, tidak menyimpan alamat IP, dan tidak mencatat apa pun bila browsermu mengirim sinyal Do Not Track atau Global Privacy Control.',
    ]],
    ['Untuk apa data dipakai', [
      'Menyusun dan menayangkan portofolio sesuai pesananmu, menghubungimu lewat WhatsApp atau email soal pesanan, dan mencatat pembayaran.',
      'Isi portofolio hanya memuat data yang kamu setujui untuk ditampilkan. Nomor registrasi profesi (seperti STR) hanya ditampilkan bila kamu memintanya.',
      'Kami tidak menjual atau menyewakan data pribadimu kepada siapa pun.',
    ]],
    ['Penyimpanan & keamanan', [
      'Data pesanan disimpan di database Supabase yang hanya bisa diakses dari server kami; tidak ada akses langsung dari browser. Panel admin dilindungi kata sandi dan sesi terenkripsi.',
      'Situs di-hosting di Vercel. Kedua penyedia ini memproses data semata-mata untuk menjalankan layanan.',
      'Data pesanan kami simpan selama portofoliomu aktif ditambah 12 bulan untuk keperluan revisi dan pembukuan, lalu dihapus.',
    ]],
    ['Hakmu', [
      'Kamu berhak meminta salinan, perbaikan, atau penghapusan data pribadimu, dan menarik persetujuan kapan saja. Portofolio yang sudah tayang dapat dinonaktifkan atas permintaanmu.',
      'Ajukan permintaan lewat kontak di bawah. Kami memverifikasi bahwa permintaan berasal dari pemesan, lalu menindaklanjutinya paling lambat 3x24 jam kerja.',
    ]],
  ],
};

const SYARAT = {
  title: 'Syarat & Ketentuan',
  intro: 'Dengan mengirim pesanan di CareerFolio, kamu menyetujui ketentuan berikut.',
  sections: [
    ['Layanan', [
      'CareerFolio menyusun portofolio online berdasarkan template yang kamu pilih dan data yang kamu kirim. Isi contoh pada preview bersifat fiktif dan tidak ikut ke portofoliomu.',
      'Kamu bertanggung jawab atas kebenaran data yang dikirim. Kami merapikan bahasa dan tata letak, tetapi tidak menambahkan klaim, angka, atau pengalaman yang tidak kamu berikan.',
    ]],
    ['Pembayaran', [
      'Pembayaran dilakukan setelah admin mengonfirmasi pesanan, melalui transfer bank atau QRIS yang dikirim admin. Pengerjaan dimulai setelah pembayaran diterima dan data inti lengkap.',
      `Revisi di luar jatah paket dikenakan ${formatRupiah(EXTRA_REVISION_PRICE)} per revisi.`,
      'Bila pesanan dibatalkan sebelum pengerjaan dimulai, pembayaran dikembalikan penuh. Setelah draf pertama dikirim, pembayaran tidak dapat dikembalikan.',
    ]],
    ['Pengerjaan & revisi', [
      'Draf pertama dikirim dalam 1–3 hari kerja setelah pembayaran dan data lengkap (prioritas 1x24 jam untuk paket Fresh Graduate ke atas).',
      'Revisi adalah perubahan isi atau penyesuaian kecil tata letak pada template yang sama. Mengganti template dihitung sebagai pesanan baru.',
    ]],
    ['Hak atas isi', [
      'Isi portofolio (teks, foto, dokumen) tetap milikmu. Desain template tetap milik CareerFolio dan dilisensikan untuk dipakai sebagai portofolio pribadimu.',
      'Kami boleh menampilkan portofoliomu sebagai contoh karya hanya dengan izin tertulismu.',
    ]],
    ['Domain', [
      'Paket Custom Domain mencakup pendaftaran domain atas namamu selama 1 tahun. Perpanjangan tahun berikutnya mengikuti harga registrar yang berlaku.',
    ]],
  ],
};

export default function Legal({ page }) {
  const doc = page === 'privasi' ? PRIVASI : SYARAT;
  return (
    <div className="bg-white py-14">
      <SEO title={`${doc.title} | CareerFolio`} path={`/${page}`} />
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">{doc.title}</h1>
        <p className="mt-2 text-sm text-gray-600">Terakhir diperbarui {UPDATED}</p>
        <p className="mt-6 text-lg leading-relaxed text-gray-800">{doc.intro}</p>
        {doc.sections.map(([h, ps]) => (
          <section key={h} className="mt-10">
            <h2 className="text-xl font-bold text-gray-900">{h}</h2>
            <div className="mt-3 space-y-3">
              {ps.map((p, i) => <p key={i} className="leading-relaxed text-gray-800">{p}</p>)}
            </div>
          </section>
        ))}
        <section className="mt-10 rounded-xl bg-gray-50 p-6">
          <h2 className="text-lg font-bold text-gray-900">Kontak</h2>
          <p className="mt-2 text-gray-800">
            CareerFolio dikelola oleh {SITE.owner}.
            {SITE.email && <> Email: <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>}
            {SITE.adminWa && <> WhatsApp: <a className="underline" href={`https://wa.me/${SITE.adminWa}`}>+{SITE.adminWa}</a>.</>}
          </p>
          <p className="mt-3 text-sm text-gray-600">
            Lihat juga {page === 'privasi' ? <Link to="/syarat" className="underline">Syarat & Ketentuan</Link> : <Link to="/privasi" className="underline">Kebijakan Privasi</Link>}.
          </p>
        </section>
      </article>
    </div>
  );
}
