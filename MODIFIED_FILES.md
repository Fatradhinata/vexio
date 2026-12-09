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
