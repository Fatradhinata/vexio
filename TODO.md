# TODO Pengembangan Vexio (Menuju Sesi 6)

Dokumen ini berisi daftar pekerjaan bertahap untuk menyelaraskan aplikasi **Vexio** dengan rancangan di `Vexio_Update_Ide.pdf` menggunakan query PostgreSQL standar pada Supabase.

---

## Fase 1: Autentikasi & Manajemen Sesi (Login & Register)
- [ ] Buat endpoint `/api/auth/login` (cek `email` dan `password` ke tabel `users` + simpan session cookie sederhana).
- [ ] Buat endpoint `/api/auth/register` untuk:
  - Role `CUSTOMER` (insert ke tabel `users`).
  - Role `VENDOR` (insert ke tabel `users` lalu otomatis insert profil toko ke tabel `convections`).
- [ ] Buat endpoint `/api/auth/logout` dan `/api/auth/me`.
- [ ] Buat halaman `/login` (form email & password + tombol Quick Demo Login untuk Customer, Vendor, dan Super Admin saat presentasi).
- [ ] Buat halaman `/register` (pilihan daftar sebagai Customer atau Vendor konveksi).
- [ ] Ganti role switcher dummy di header `DashboardShell` dengan profil user yang sedang login dan tombol Logout.

## Fase 2: Pemisahan Role & Pengalaman Customer
- [ ] Filter data `orders`, `invoices`, dan `products` di `/api/bootstrap` berdasarkan user yang login.
- [ ] Pisahkan tampilan `/dashboard` untuk `CUSTOMER` agar hanya menampilkan ringkasan pesanan & tagihan invoice miliknya (bukan laba bersih toko).
- [ ] Batasi akses menu sidebar dan halaman `/dashboard/catalog`, `/dashboard/finance`, dan `/dashboard/admin` sesuai fixed role (`CUSTOMER`, `VENDOR`, `SUPER_ADMIN`).
- [ ] Hubungkan form checkout di `CatalogSection` agar otomatis memakai `customer_id` dan `customer_name` dari user yang sedang login (arahkan ke `/login` jika belum login).

## Fase 3: Kelengkapan Fitur Vendor & Super Admin
- [ ] Tambah fitur **Edit Produk** pada `/dashboard/catalog` beserta endpoint `PUT` / `PATCH` di `/api/products`.
- [ ] Tambah halaman **Profil Konveksi** (`/dashboard/profile`) untuk Vendor mengubah `shop_name`, `province`, `city`, `address`, `description`, dan `bank_account`.
- [ ] Tambah fitur **Tambah / Kelola Kategori Global** untuk Super Admin di `/dashboard/admin`.

## Fase 4: Polish Landing Page & Verifikasi End-to-End
- [ ] Hubungkan klik kartu kategori di `ArenaSection` agar langsung scroll dan memfilter katalog di `#catalog`.
- [ ] Beri feedback UI pada form newsletter di `FooterSection` agar tidak terasa tombol mati.
- [ ] Uji coba alur lengkap end-to-end:
  1. Register Vendor baru -> Verifikasi oleh Super Admin.
  2. Vendor tambah & edit produk katalog.
  3. Customer login -> Checkout produk dari katalog -> Invoice otomatis terbit.
  4. Customer upload bukti bayar -> Vendor verifikasi `PAID` -> Otomatis tercatat di Pembukuan.
- [ ] Build, commit per file, push ke `main`, dan deploy ulang ke Vercel Production.
