# BookLab – Aplikasi Peminjaman Ruang & Laboratorium

**Situs tayang:** `https://booklab.vercel.app` *(ganti dengan URL Vercel Anda setelah deploy)*

Sistem digital pengajuan peminjaman ruang kelas, laboratorium, dan aula sekolah. Peminjam dapat mengajukan permohonan, mendapat nomor ID, dan memantau status persetujuan. Admin sarana-prasarana mengelola permohonan dan data ruang melalui dashboard yang dilindungi sesi.

---

## 1. Cara Menjalankan Proyek Secara Lokal

**Prasyarat:** Node.js 18+, npm

```bash
# 1. Clone repositori
git clone <URL_REPO> booklab
cd booklab

# 2. Instal dependensi
npm install

# 3. Buat file .env.local (tidak masuk ke repositori)
#    Isi dengan nilai asli dari proyek Supabase Anda (lihat daftar variabel di bawah)

# 4. Jalankan server pengembangan
npm run dev
# Buka http://localhost:3000

# 5. Build produksi
npm run build
npm run start
```

### Variabel Lingkungan yang Dibutuhkan

Buat file `.env.local` di akar proyek dan isi variabel berikut (**jangan tulis nilainya di sini atau di repositori**):

| Variabel | Keterangan |
| :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase (dipakai server & client) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Kunci publik Supabase – hanya untuk `SELECT` tabel `ruang` |
| `SUPABASE_SECRET_KEY` | Kunci rahasia Supabase (`service_role`) – **server only**, tidak pernah `NEXT_PUBLIC_` |
| `ADMIN_PASSWORD` | Kata sandi login admin – **server only** |
| `SESSION_SECRET` | Kunci untuk HMAC-SHA256 sesi cookie admin – **server only** |

### Akses Admin (Demo / Pengujian)

| Keterangan | Nilai |
| :--- | :--- |
| **URL halaman login** | `/login` |
| **Password admin** | `adminkeren123` |

Setelah login, Anda akan diarahkan ke `/admin` (dashboard permohonan) dan `/admin/ruang` (manajemen ruang).

---

## 2. Daftar Halaman & Fungsinya

| Rute | Akses | Fungsi |
| :--- | :---: | :--- |
| `/` | Publik | Beranda: ringkasan aplikasi, daftar ruang aktif, cara penggunaan |
| `/ruang` | Publik | Daftar ruang aktif; filter berdasarkan jenis via `?jenis=lab|kelas|aula` |
| `/ruang/[id]` | Publik | Detail ruang (nama, jenis, kapasitas, lokasi) + jadwal disetujui (tanpa nama peminjam) |
| `/pinjam` | Publik | Formulir pengajuan peminjaman; isian tetap saat validasi gagal; tampilkan ID setelah sukses |
| `/peminjaman` | Publik | Jadwal publik seluruh ruang yang sudah disetujui (tanpa data pribadi) |
| `/cek` | Publik | Cek status pengajuan dengan kombinasi ID + nama peminjam (harus cocok persis) |
| `/login` | Publik | Login admin; redirect ke `/admin` jika sudah login |
| `/admin` | Admin | Dashboard permohonan: detail lengkap + filter status + tombol Setujui/Tolak |
| `/admin/ruang` | Admin | Manajemen ruang: tambah, aktifkan/nonaktifkan, hapus (dilindungi) |

---

## 3. Aturan Bisnis & Lapisan Implementasi

| Aturan | Server | Database |
| :--- | :---: | :---: |
| Ruang harus berstatus aktif | ✅ | – |
| Tanggal valid, tidak lampau, ≤ 60 hari, bukan Sabtu/Minggu | ✅ | – |
| Jam operasional 07:00–17:00, selesai > mulai, durasi ≤ 3 jam | ✅ | ✅ CHECK |
| `jumlah_orang` > 0 | ✅ | ✅ CHECK |
| `jumlah_orang` ≤ kapasitas ruang | ✅ | – |
| Panjang teks (`peminjam` 3–40, `keperluan` 5–120) | ✅ | ✅ CHECK |
| Tidak bertumpuk dengan jadwal disetujui | ✅ | ✅ EXCLUDE |
| Alasan penolakan ≥ 5 karakter | ✅ | ✅ CHECK |
| Ruang yang pernah dipinjam tidak dapat dihapus | ✅ | ✅ FK RESTRICT |
| Halaman & Server Action admin hanya untuk admin | ✅ | RLS blokir kunci publik |

**Catatan aturan server-only:**
- Validasi tanggal tidak di-DB karena bergantung pada `current_date` relatif.
- Validasi kapasitas tidak di-DB karena membutuhkan `JOIN` ke tabel `ruang`.
- Aturan Sabtu/Minggu tidak di-DB karena bergantung pada logika kalender.

---

## 4. Keamanan: Kunci Supabase, RLS, dan Bukti

### Kunci yang Digunakan di Mana

| Kunci | Di mana | Akses |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Server & client (aman dibaca browser) | `SELECT` tabel `ruang` saja |
| `SUPABASE_SECRET_KEY` (`service_role`) | **Server only** (Server Actions, Route Handlers) | Semua operasi semua tabel |

`SUPABASE_SECRET_KEY` tidak pernah di-prefix `NEXT_PUBLIC_`, tidak pernah diimpor dari file `"use client"`, dan tidak pernah dikirim ke browser.

### Apa yang RLS Blokir

- **Tabel `ruang`:** kunci publik hanya bisa `SELECT`. `INSERT`, `UPDATE`, `DELETE` ditolak RLS walaupun kunci bocor.
- **Tabel `peminjaman`:** kunci publik **tidak ada akses sama sekali** (tidak ada policy untuk `anon`/`authenticated`). Data pribadi peminjam (nama, keperluan) tidak bisa dibaca dari luar server.

### Bukti RLS (curl dengan placeholder)

```bash
# Variabel bantu
URL="https://<PROJECT_ID>.supabase.co"
PUB_KEY="<NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY>"

# ✅ Harus berhasil – SELECT ruang dengan kunci publik
curl "$URL/rest/v1/ruang?select=id,nama,jenis" \
  -H "apikey: $PUB_KEY" \
  -H "Authorization: Bearer $PUB_KEY"
# Respons: array JSON berisi data ruang

# ❌ Harus ditolak – SELECT peminjaman dengan kunci publik
curl "$URL/rest/v1/peminjaman?select=*" \
  -H "apikey: $PUB_KEY" \
  -H "Authorization: Bearer $PUB_KEY"
# Respons: array kosong [] atau 403 (RLS memblokir semua baris)

# ❌ Harus ditolak – INSERT ruang dengan kunci publik
curl -X POST "$URL/rest/v1/ruang" \
  -H "apikey: $PUB_KEY" \
  -H "Authorization: Bearer $PUB_KEY" \
  -H "Content-Type: application/json" \
  -d '{"nama":"Test","jenis":"lab","kapasitas":10,"lokasi":"Test"}'
# Respons: 403 Forbidden
```

---

## 5. Bug Nyata yang Ditemukan Selama Pengembangan

**Gejala:** Build produksi (`npm run build`) gagal dengan error `Cannot read properties of undefined (reading 'id')` pada halaman `/cek`.

**Akar penyebab:** `FormCek` adalah Client Component yang menggunakan `useActionState`. Saat Next.js melakukan pre-render statik pada halaman `/cek`, ia me-render komponen di server dengan initial state dari `cekInitialState`. Namun karena `useActionState` tidak tereksekusi di server seperti di client, `state.values` terbaca sebagai `undefined` pada saat pre-render, menyebabkan akses ke `state.values.id` melempar `TypeError`.

**Perbaikan:** Dua langkah – (a) tambahkan optional chaining `state.values?.id ?? ""` pada `defaultValue` di `FormCek.tsx` agar tidak crash saat `values` belum tersedia; (b) tambahkan `export const dynamic = "force-dynamic"` di `app/cek/page.tsx` agar halaman tidak di-pre-render secara statik.

---

## 6. Bagian yang Belum Selesai / Catatan Pengembangan Lanjutan

Poin-poin berikut masih menggunakan **data dummy in-memory** dan belum terhubung ke Supabase:

- [ ] **Koneksi Supabase:** seluruh fungsi di `lib/dummy-data.ts` perlu diganti dengan client Supabase (`lib/supabase-public.ts` untuk kunci publik, `lib/supabase-server.ts` untuk kunci rahasia).
- [ ] **`database.sql` dijalankan di Supabase:** skrip sudah lengkap di `database.sql`, tinggal dieksekusi di SQL Editor Supabase.
- [ ] **Deploy ke Vercel:** atur environment variables di dashboard Vercel, hubungkan repositori GitHub.
- [ ] **Dynamic rendering:** halaman `/peminjaman`, `/ruang/[id]`, dan `/admin` sudah menggunakan `dynamic = "force-dynamic"` atau dirender on-demand; pastikan cache tidak menyebabkan jadwal baru tidak muncul setelah migrasi ke Supabase.
- [ ] **Data dummy tidak persisten:** perubahan (approve, reject, tambah ruang) hanya ada di memori server dan hilang saat server restart. Ini by design untuk fase dummy sebelum Supabase.

**Di luar scope pengerjaan ini** (menjadi tanggung jawab pengguna):
- Deployment ke Vercel (URL publik)
- Lembar perencanaan waktu dan daftar periksa mandiri
