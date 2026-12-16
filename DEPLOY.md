# Catatan Deploy CareerFolio (Supabase + Vercel)

Checklist untuk membuat CareerFolio online. Butuh waktu sekitar 20 menit.
Jangan pernah menaruh nilai kunci rahasia di file ini atau di commit mana pun.

## 0. Persiapan lokal

```bash
git checkout main
git pull
npm install
npm run dev        # cek dulu jalan di http://localhost:5173
```

## 1. Supabase (database)

- [ ] Buka supabase.com, lalu **New project**: nama `careerfolio`, region **Southeast Asia (Singapore)**.
      Simpan password database di tempat aman.
- [ ] Tunggu project siap, buka **SQL Editor**, lalu **New query**.
- [ ] Salin seluruh isi `supabase/migrations/20261215000000_init.sql`, tempel, lalu **Run**. Hasilnya harus *Success*.
      Aman dijalankan ulang.
- [ ] Buka **Project Settings → API** dan catat:
  - **Project URL** → `SUPABASE_URL`
  - **service_role** key (BUKAN `anon`) → `SUPABASE_SERVICE_ROLE_KEY` (rahasia)

## 2. Buat dua rahasia di komputer sendiri

- [ ] `JWT_SECRET`: jalankan perintah ini, lalu salin hasilnya.
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
  ```
- [ ] `ADMIN_PASSWORD`: buat sendiri, minimal 10 karakter, dan jangan pakai `admin-lokal-123`.

## 3. Vercel

- [ ] Buka vercel.com, login dengan GitHub, lalu **Add New → Project**. Pilih repo **CareerFolio** dan klik **Import**.
      Framework terdeteksi **Vite**, jadi pengaturan build tidak perlu diubah.
- [ ] Isi **Environment Variables**:

| Nama | Isi | Wajib |
|---|---|---|
| `SUPABASE_URL` | Project URL | ya |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role key | ya |
| `ADMIN_PASSWORD` | password admin | ya |
| `JWT_SECRET` | hasil perintah langkah 2 | ya |
| `VITE_ADMIN_WA` | nomor WA admin, format `628xxxx` | disarankan |
| `VITE_CONTACT_EMAIL` | email kontak | opsional |
| `VITE_BANK_NAME` / `VITE_BANK_ACCOUNT` / `VITE_BANK_HOLDER` | info rekening | opsional |
| `VITE_QRIS_IMAGE` | mis. `/qris.png` (taruh file di `public/`) | opsional |

  Empat variabel wajib harus terisi. Tanpa itu, pesanan di versi online akan gagal
  karena di production server tidak memakai penyimpanan sementara.
  Variabel berawalan `VITE_` terlihat pengunjung, jadi isi hanya dengan info publik.

- [ ] Klik **Deploy**. Kamu akan mendapat link seperti `careerfolio-xxx.vercel.app`.
- [ ] Tambahkan `VITE_SITE_URL` berisi link tersebut (atau domain sendiri), lalu **Redeploy**.

## 4. Tes setelah online

- [ ] Buka situs dari HP, pilih template, dan buat pesanan percobaan. Halaman sukses harus menampilkan kode `CF-...`.
- [ ] Buka `/login`, masuk dengan `ADMIN_PASSWORD`, dan pastikan pesanan tadi muncul di dasbor.
- [ ] Di Supabase, buka **Table Editor → orders** dan pastikan datanya tersimpan.
- [ ] Hapus atau batalkan pesanan percobaan.

## Kalau gagal

- Lihat log di **Vercel → Deployments → (deploy terbaru) → Logs / Functions**.
- Error **500 saat pesan**: biasanya `SUPABASE_URL` atau `SUPABASE_SERVICE_ROLE_KEY` salah, atau migrasi belum dijalankan.
- **Gagal login admin**: cek `ADMIN_PASSWORD` dan `JWT_SECRET`, lalu Redeploy setelah mengubah variabel.
- Setelah mengubah variabel apa pun, selalu **Redeploy** supaya perubahannya terbaca.

## Opsional: notifikasi WhatsApp saat ada pesanan baru

- [ ] Daftar di fonnte.com, sambungkan nomor WA **pengirim** (sebaiknya nomor khusus bisnis), lalu salin token perangkat.
- [ ] Di Vercel, tambahkan:

| Nama | Isi |
|---|---|
| `FONNTE_TOKEN` | token perangkat Fonnte (rahasia) |
| `ADMIN_NOTIFY_WA` | nomor admin **penerima**, mis. `6281234567890`; beberapa nomor dipisah koma |
| `SITE_URL` | alamat situs, agar pesan berisi tautan ke admin |
| `NOTIFY_WEBHOOK_URL` / `NOTIFY_WEBHOOK_SECRET` | opsional, untuk n8n/Make/Zapier |

- [ ] Redeploy, buka **Admin → Pengaturan**, lalu klik **Kirim pesan uji**.

Isi pesannya: kode, nama, jurusan, template, paket, harga, dan tautan `wa.me` untuk langsung chat pelanggan.
Kalau Fonnte gagal, pesanan tetap tersimpan; kegagalannya tercatat di log Vercel.

## Opsional: domain sendiri

**Vercel → Settings → Domains**: tambahkan domain, ikuti instruksi DNS dari Vercel,
lalu ganti `VITE_SITE_URL` ke domain itu dan Redeploy.
