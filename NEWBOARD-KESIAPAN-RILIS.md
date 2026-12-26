# Kesiapan rilis NEWBOARD

## Status

Empat migrasi SQL telah diterapkan ke multidb dengan persetujuan pemilik. Frontend yang sesuai tersedia di workspace dan belum diterbitkan.

- `supabase_newboard_bayar_bon_atomic.sql` menyiapkan pembayaran bon dalam satu transaksi database, dengan penguncian saldo dan pemeriksaan saldo terakhir.
- `supabase_newboard_staff_invites.sql` menyiapkan undangan sekali pakai yang terikat email dan berlaku 24 jam. Pemilik, admin, atau superadmin dapat membuat undangan sesuai akses toko.
- `supabase_newboard_menu_read.sql` mengizinkan pengguna membaca pengaturan menu tokonya. Aplikasi memakai pengaturan tersebut untuk navigasi dan pemeriksaan halaman.
- `supabase_newboard_role_guard.sql` menambahkan pembatas peran pengelola pada tabel keuangan dan perubahan data master tertentu. Tinjau kecocokannya dengan pembagian tugas toko sebelum diterapkan.

Pemeriksaan katalog mengonfirmasi fungsi pembayaran, fungsi dan tabel undangan, 21 kebijakan peran, serta kebijakan baca menu. Migrasi tidak menjalankan pembayaran atau membuat akun bisnis.

## Sebelum rilis

1. Siapkan cadangan database dan salinan frontend yang sedang berjalan. Simpan definisi fungsi `handle_new_user` dan kebijakan RLS sebelum migrasi.
2. Tinjau SQL baru dan terapkan di lingkungan uji terlebih dahulu. Terapkan SQL undangan, pembayaran, pembacaan menu, dan pembatas peran sebelum frontend yang memakainya.
3. Periksa pendaftaran pemilik dan karyawan, undangan kedaluwarsa dan pemakaian ulang, pembayaran termasuk saldo berubah dan deposit, serta menu yang dinonaktifkan.
4. Gunakan akun dari dua toko dan peran berbeda untuk memeriksa akses langsung ke Data API. Kebijakan saat ini masih memberi akses operasional luas di dalam satu toko. SQL pembatas peran mempersempit sebagian akses. Pembaruan stok dan saldo masih memerlukan pengamanan melalui transaksi server. Pembatasan menu di browser tidak membatasi Data API.
5. Selesaikan aturan izin per peran dan transaksi atomik untuk POS, pengiriman, dan penerimaan stok. Ketiganya masih melakukan beberapa penulisan terpisah.
6. Setelah hasil ditinjau dan rilis disetujui, terapkan migrasi ke proyek yang benar dan terbitkan frontend yang sesuai.

## Pemulihan

Jika rilis gagal, kembalikan frontend dari cadangan. Pulihkan definisi `handle_new_user` dari cadangan sebelum menonaktifkan undangan. Cabut akses eksekusi fungsi baru dan hapus kebijakan `newboard_permission_store_read` jika perlu. Pertahankan catatan pembayaran dan profil yang sudah dibuat. Periksa transaksi dan undangan yang terjadi selama rilis sebelum mencoba kembali.

## Pemeriksaan saat ini

Sintaks JavaScript pada berkas yang diubah diperiksa secara lokal. Keempat migrasi berhasil diterapkan ke multidb dan keberadaan objek dikonfirmasi melalui katalog. Alur browser, transaksi nyata, dan akses antarperan belum diverifikasi. Advisor masih melaporkan fungsi dengan search path yang dapat berubah serta perlindungan kata sandi bocor yang belum aktif.
