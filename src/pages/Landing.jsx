import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus } from 'lucide-react';
import SEO from '../components/common/SEO';
import TemplateThumb from '../components/catalog/TemplateThumb';
import { CATEGORIES, PACKAGES, EXTRA_REVISION_PRICE, formatRupiah } from '../data/catalog';
import { TEMPLATES, templateById, templatesByCategory } from '../data/templates';
import { track } from '../lib/track';
import { waLink } from '../lib/site';

const HERO_IDS = ['kebidanan', 'dokter-umum', 'k3'];

const STEPS = [
  ['Pilih template', 'Buka katalog, saring per rumpun jurusan, lalu lihat preview versi laptop dan ponsel.'],
  ['Isi form pesanan', 'Pertanyaannya menyesuaikan jurusanmu: klinik stase, proyek lapangan, karya, atau publikasi.'],
  ['Konfirmasi & bayar', 'Admin menghubungimu lewat WhatsApp, memastikan data, lalu mengirim info pembayaran.'],
  ['Terima & revisi', 'Draf dikirim dalam 1–3 hari kerja. Revisi sesuai jatah paket sampai kamu puas.'],
];

const FAQ = [
  ['Saya bukan anak IT. Perlu mengerti kode?', 'Tidak. Kamu cukup mengisi form dan mengirim berkas (foto, CV, sertifikat). Kami yang menyusun dan menayangkan.'],
  ['Apakah isi contoh di template ikut ke portofolio saya?', 'Tidak. Nama, institusi, dan angka di preview adalah data fiktif untuk memperlihatkan tata letak. Portofoliomu hanya berisi data yang kamu kirim.'],
  ['Bagaimana kalau jurusan saya tidak ada di katalog?', 'Pilih template dari rumpun yang paling dekat, lalu tulis jurusanmu di form. Struktur bagian bisa kami sesuaikan dengan istilah di bidangmu.'],
  ['Apakah data pasien atau data proyek saya aman ditampilkan?', 'Kami tidak menampilkan identitas pasien, klien, atau data rahasia. Studi kasus ditulis tanpa nama dan angka sensitif disamarkan atas persetujuanmu.'],
  ['Bisa ganti template setelah jadi?', 'Revisi berlaku untuk isi dan penyesuaian kecil pada template yang sama. Ganti template dihitung sebagai pesanan baru.'],
  ['Berapa lama portofolio aktif?', 'Selama layanan berjalan, tanpa biaya bulanan. Paket Custom Domain mencakup domain pribadi selama 1 tahun pertama.'],
];

export default function Landing() {
  useEffect(() => track('landing'), []);
  const hero = HERO_IDS.map(templateById).filter(Boolean);
  const wa = waLink('Halo CareerFolio, saya mau tanya soal portofolio.');

  return (
    <div className="bg-white text-gray-900">
      <SEO />

      {/* Pembuka */}
      <section className="border-b border-gray-200">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8 lg:pt-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-600">Portofolio online untuk semua jurusan</p>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Bukan template IT yang dipaksakan ke jurusanmu.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700">
              Bidan butuh tabel kompetensi asuhan, insinyur sipil butuh lembar proyek, penari butuh repertoar.
              CareerFolio menyusun portofolio dengan struktur dan bahasa yang dipakai di bidangmu sendiri.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/catalog" className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3.5 font-semibold text-white hover:bg-gray-700">
                Lihat {TEMPLATES.length} template <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href="#harga" className="inline-flex items-center rounded-lg border border-gray-300 px-6 py-3.5 font-semibold hover:border-gray-900">
                Mulai {formatRupiah(PACKAGES[0].price)}
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-600">{CATEGORIES.length} rumpun ilmu · preview laptop & ponsel · dikerjakan manusia, bukan generator otomatis</p>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none" aria-hidden="true">
            {hero[1] && (
              <div className="overflow-hidden rounded-xl border border-gray-200 shadow-xl">
                <TemplateThumb template={hero[1]} />
              </div>
            )}
            {hero[0] && (
              <div className="absolute -bottom-8 -left-4 w-[46%] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg sm:-left-8">
                <TemplateThumb template={hero[0]} />
              </div>
            )}
            {hero[2] && (
              <div className="absolute -right-3 -top-6 hidden w-[38%] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg sm:block">
                <TemplateThumb template={hero[2]} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Rumpun */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="rumpun-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="rumpun-h" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Cari dari rumpun ilmumu</h2>
            <p className="mt-3 max-w-2xl text-gray-700">Setiap template ditulis untuk satu jurusan: istilah, urutan bagian, dan bukti kompetensi yang lazim diminta di bidang itu.</p>
          </div>
          <Link to="/catalog" className="font-semibold underline underline-offset-4">Semua template</Link>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const n = templatesByCategory(c.id).length;
            return (
              <li key={c.id} className="bg-white">
                <Link to={`/catalog?rumpun=${c.id}`} className="group flex h-full flex-col p-6 hover:bg-gray-50">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-lg font-bold">{c.name}</span>
                    <span className="shrink-0 text-sm tabular-nums text-gray-600">{n ? `${n} template` : 'segera'}</span>
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-gray-700">{c.who}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gray-900 opacity-70 group-hover:opacity-100">
                    Lihat <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Cara pesan */}
      <section id="cara-pesan" className="scroll-mt-20 bg-gray-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Cara pesan</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="border-t border-white/25 pt-5">
                <span className="font-mono text-sm text-gray-400">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-bold">{t}</h3>
                <p className="mt-2 leading-relaxed text-gray-300">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Harga */}
      <section id="harga" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Harga sekali bayar</h2>
        <p className="mt-3 max-w-2xl text-gray-700">Tanpa langganan bulanan. Semua template bisa dipakai di paket mana pun.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <div key={p.id} className={`relative flex flex-col rounded-xl border p-7 ${p.popular ? 'border-gray-900 ring-1 ring-gray-900' : 'border-gray-200'}`}>
              {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">Paling banyak dipilih</span>}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="mt-3 text-4xl font-extrabold tabular-nums tracking-tight">{formatRupiah(p.price)}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-gray-800">
                    <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
              <Link
                to={`/catalog?paket=${p.id}`}
                className={`mt-8 rounded-lg px-5 py-3 text-center font-semibold ${p.popular ? 'bg-gray-900 text-white hover:bg-gray-700' : 'border border-gray-300 hover:border-gray-900'}`}
              >
                Pilih paket {p.name}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-gray-600">Revisi tambahan di luar jatah paket: {formatRupiah(EXTRA_REVISION_PRICE)} per revisi.</p>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Pertanyaan yang sering masuk</h2>
          <div className="mt-10 divide-y divide-gray-300 border-y border-gray-300">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden />
                </summary>
                <p className="pb-5 leading-relaxed text-gray-700">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ajakan */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Siap dilihat perekrut?</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-700">Mulai dari katalog. Kalau masih ragu memilih, tanya admin dulu.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/catalog" className="rounded-lg bg-gray-900 px-6 py-3.5 font-semibold text-white hover:bg-gray-700">Buka katalog</Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-gray-300 px-6 py-3.5 font-semibold hover:border-gray-900">Tanya lewat WhatsApp</a>}
        </div>
      </section>
    </div>
  );
}
