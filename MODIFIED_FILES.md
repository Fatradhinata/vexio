# Modified Files (Fase 1: Autentikasi & Manajemen Sesi)

## File Baru
- `src/lib/session.ts` - Helper encode/decode cookie `vexio_session` (HMAC-SHA256) dan `getServerSession()`.
- `src/app/api/auth/login/route.ts` - `POST` login, cek `email` dan `password_hash` di tabel `users`, ambil `convectionId` jika role `VENDOR`, lalu set cookie `vexio_session`.
- `src/app/api/auth/register/route.ts` - `POST` register untuk `CUSTOMER` (insert `users`) dan `VENDOR` (insert `users` + `convections`), lalu set cookie `vexio_session`.
- `src/app/api/auth/logout/route.ts` - `POST` hapus cookie `vexio_session`.
- `src/app/api/auth/me/route.ts` - `GET` baca session aktif dan sinkronkan data user dari tabel `users` / `convections`.
- `src/app/login/page.tsx` - Halaman login email/password beserta tombol Quick Demo Login untuk `CUSTOMER`, `VENDOR`, dan `SUPER_ADMIN`.
- `src/app/register/page.tsx` - Halaman pendaftaran akun `CUSTOMER` atau `VENDOR` (lengkap dengan form profil konveksi).

## File Diubah
- `src/lib/vexio-store.tsx` - Tambah state `authUser`, `authLoaded`, `refreshAuth`, `refreshBootstrap`, dan `logout` yang terhubung ke `/api/auth/*`.
- `src/components/dashboard/DashboardShell.tsx` - Hapus role switcher dummy di header, tampilkan nama & role user yang login, tombol Keluar, serta guard jika belum login.
- `src/components/storefront/Navbar.tsx` - Tampilkan tombol `Masuk` (`/login`) saat belum login atau nama user + link `/dashboard` saat sudah login.
- `TODO.md` - Tandai seluruh item Fase 1 selesai.

---

# Modified Files (Fase 2: Pemisahan Role & Pengalaman Customer)

## File Diubah
- `src/app/api/bootstrap/route.ts` - Filter `orders`, `order_items`, `invoices`, dan `financial_records` berdasarkan `getServerSession()` (`CUSTOMER` hanya melihat miliknya, `VENDOR` hanya melihat tokonya).
- `src/app/api/orders/route.ts` - `POST` order wajib memiliki session login (`401` jika belum login) dan memakai `session.userId` sebagai `customer_id`.
- `src/lib/vexio-store.tsx` - Panggil `refreshBootstrap()` setelah `refreshAuth()` agar data langsung menyesuaikan akun yang login.
- `src/components/dashboard/DashboardShell.tsx` - Terapkan guard rute berdasarkan role (`CUSTOMER` diblokir dari halaman catalog, finance, admin; `VENDOR` diblokir dari admin).
- `src/app/dashboard/page.tsx` - Tampilkan view khusus `Ringkasan Pesanan Saya` untuk role `CUSTOMER` tanpa menampilkan laba bersih/kas toko.
- `src/components/storefront/CatalogSection.tsx` - Modal checkout mengarahkan ke `/login` jika belum login dan mengisi nama pemesan dari `authUser.name`.
- `TODO.md` - Tandai seluruh item Fase 2 selesai.

---

# Modified Files (Fase 3: Kelengkapan Fitur Vendor & Super Admin)

## File Baru
- `src/app/api/categories/route.ts` - `POST` tambah kategori global (auto-slug) dan `DELETE` hapus kategori.
- `src/app/dashboard/profile/page.tsx` - Halaman `Profil Konveksi` untuk Vendor mengubah nama usaha, provinsi, kota, alamat, rekening, dan deskripsi.

## File Diubah
- `src/app/api/products/route.ts` - Tambah handler `PUT` untuk edit data produk katalog.
- `src/app/api/convections/route.ts` - Tambah handler `PUT` untuk update profil konveksi Vendor.
- `src/lib/vexio-store.tsx` - Tambah `updateProduct`, `updateConvectionProfile`, `addCategory`, dan `deleteCategory`.
- `src/components/dashboard/DashboardShell.tsx` - Tambah menu `Profil Konveksi` (`/dashboard/profile`) untuk role `VENDOR`.
- `src/app/dashboard/catalog/page.tsx` - Tambah tombol & modal `Edit Produk`.
- `src/app/dashboard/admin/page.tsx` - Tambah section `Kelola Kategori Global` untuk Super Admin.
- `TODO.md` - Tandai seluruh item Fase 3 selesai.

---

# Modified Files (Fase 4: Polish Landing Page & Verifikasi End-to-End)

## File Diubah
- `src/components/storefront/ArenaSection.tsx` - Tambah handler klik kartu kategori yang mengirim event `vexio:filter-catalog` dan scroll ke `#catalog`.
- `src/components/storefront/CatalogSection.tsx` - Tambah listener event `vexio:filter-catalog` untuk memfilter produk dari `ArenaSection`.
- `src/components/storefront/FooterSection.tsx` - Tambah state & pesan konfirmasi saat form newsletter disubmit.
- `TODO.md` - Tandai seluruh item Fase 4 selesai.

---

# Modified Files (Auth UI: WebGL SilkBackground & Financial Abstract Blur)

## File Baru
- `src/components/SilkBackground.tsx` - Canvas WebGL shader gelombang sutra (`login` dan `register` variants).
- `src/components/FinancialAbstractBackdrop.tsx` - Layer elemen abstrak keuangan (grafik arus kas, kartu invoice `PAID`, laba bersih, mutasi kas) dengan efek blur di belakang form.

## File Diubah
- `src/app/login/page.tsx` - Form login di tengah dengan `SilkBackground`, `FinancialAbstractBackdrop`, dan kartu frosted glass.
- `src/app/register/page.tsx` - Form register di tengah dengan `SilkBackground`, `FinancialAbstractBackdrop`, dan kartu frosted glass.

---

# Modified Files (Marketplace /katalog & Order via WhatsApp)

## File Baru
- `src/app/katalog/page.tsx` - Halaman marketplace `/katalog` dengan strip konveksi se-Indonesia, filter Provinsi, Kota, Kategori, Vendor, Terverifikasi, Sort, serta tombol `Pesan` (auto-invoice) dan `Via WA`.

## File Diubah
- `src/types/vexio.ts` - Tambah field opsional `phone` pada interface `Convection`.
- `src/lib/format.ts` - Tambah helper `buildWhatsAppUrl()` untuk link `wa.me/62...`.
- `src/app/api/bootstrap/route.ts` - Join `users:user_id(phone)` saat mengambil `convections`.
- `src/components/storefront/Navbar.tsx` - Arahkan link `Katalog` ke `/katalog`.
- `src/components/storefront/CatalogSection.tsx` - Tambah link ke `/katalog` dan tombol `Pesan via WhatsApp` di setiap kartu produk.
