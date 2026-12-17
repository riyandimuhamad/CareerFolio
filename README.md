# CareerFolio

Layanan portofolio online untuk mahasiswa dan fresh graduate dari semua rumpun ilmu. Pengunjung memilih template sesuai jurusan, mengisi form pesanan, lalu admin menindaklanjuti lewat WhatsApp dan panel admin.

- **Frontend:** Vite + React 19 + Tailwind CSS
- **Backend:** Vercel Functions di folder `api/` (kode bersama di `server/`)
- **Data:** Supabase (tabel `orders` dan `events`), diakses hanya dari server

## Menjalankan di komputer sendiri

Butuh Node.js 20 atau lebih baru.

```bash
git clone https://github.com/riyandimuhamad/careerfolio.git
cd careerfolio
npm install
cp .env.example .env   # isi sesuai kebutuhan, boleh kosong untuk coba-coba
npm run dev
```

Buka http://localhost:5173. Saat `npm run dev`, folder `api/` ikut berjalan lewat plugin Vite (`server/dev-api.js`), jadi tidak perlu Vercel CLI.

Bila `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` kosong, pesanan disimpan **di memori** (hilang saat server dimatikan). Panel admin menampilkan peringatan untuk mode ini.

### Masuk ke panel admin

| | |
|---|---|
| Alamat | http://localhost:5173/login |
| Kata sandi | isi `ADMIN_PASSWORD` di `.env`; bila kosong (atau kurang dari 10 karakter) di lokal: `admin-lokal-123` |

Admin hanya memakai kata sandi, tanpa nama pengguna. Kata sandi bawaan `admin-lokal-123` tidak pernah berlaku
di production: di Vercel server menolak berjalan sampai `ADMIN_PASSWORD` dan `JWT_SECRET` diisi.

## Menyiapkan Supabase

1. Buat project di Supabase.
2. Buka **SQL Editor**, tempel isi `supabase/migrations/20261215000000_init.sql`, jalankan.
   (Atau dengan Supabase CLI: `supabase db push`.)
3. Salin **Project URL** dan **service_role key** dari Project Settings → API ke `.env`.

Tabel memakai Row Level Security tanpa policy untuk `anon`/`authenticated`, jadi tidak bisa dibaca dari browser. Semua akses lewat `api/` dengan service role. Jangan pernah memberi awalan `VITE_` pada kunci rahasia.

## Deploy ke Vercel

Checklist lengkap langkah demi langkah ada di [DEPLOY.md](DEPLOY.md).

1. Import repositori di Vercel (framework: Vite).
2. Isi Environment Variables: semua yang ada di `.env.example`. `ADMIN_PASSWORD` minimal 10 karakter, `JWT_SECRET` minimal 32 karakter acak.
3. Deploy. `vercel.json` sudah mengatur rewrite SPA, header keamanan, dan cache aset.

Di Vercel, server menolak berjalan tanpa Supabase dan rahasia admin, supaya pesanan tidak pernah tersimpan di memori secara diam-diam.

## Struktur

```
api/                 Endpoint: orders, track, admin/{login,logout,session,orders,stats,export}
server/              HTTP helper, auth (JWT cookie httpOnly), validasi pesanan, penyimpanan
supabase/migrations/ Skema database
src/data/catalog.js  Rumpun ilmu, paket & harga, status pesanan (dipakai frontend & server)
src/data/orderFields.js  Pertanyaan form per rumpun
src/data/templates/
  themes.js          64 tema (gaya + palet + huruf)
  majors/*.js        Isi contoh per jurusan, dikelompokkan per rumpun
  legacy.js          Template lama (komponen khusus)
src/components/portfolio/
  styles/*.jsx       11 gaya tata letak: Editorial, Clinical, Blueprint, FieldJournal,
                     Metrics, Studio, Academic, Community, Swiss, Stage, Terminal
  blocks.jsx         Blok isi (pengalaman, proyek, tabel, publikasi, karya, ...)
```

## Menambah template jurusan

Tambahkan satu entri `T(...)` di file rumpun yang sesuai, misalnya `src/data/templates/majors/teknik.js`:

```js
T('teknik-nuklir', K, 'Teknik Nuklir', 'blueprint-navy', 'Nama Template', 'Deskripsi singkat.', {
  person: person('Nama, S.T.', 'Judul profesi', { univ, year, loc, status }, 'Ringkasan diri.'),
  highlights: hl(['angka', 'keterangan'], ...),
  sections: [S.exp(...), S.proj(...), S.table(...), S.cred(...)],
})
```

Semua orang, angka, dan pengalaman di isi contoh **fiktif**. Halaman preview menampilkan keterangan itu kepada pengunjung.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan + API |
| `npm run build` | Build produksi ke `dist/` |
| `npm run lint` | ESLint |
| `npm run check:themes` | Uji kontras warna semua tema (WCAG) |
