# Panduan agen NEWBOARD

## Identitas dan ruang lingkup
NEWBOARD adalah aplikasi web POS dan back office untuk operasional toko. Nama antarmuka juga memakai PosApp. Kode memuat penjualan, inventori, pengiriman dan keuangan. Hubungan atau kebutuhan bisnis SIFAHMI belum terkonfirmasi. Minta definisi pemilik bisnis sebelum merancang modul baru.

## Arsitektur aktual
Halaman HTML mandiri di root memuat CSS, JavaScript inline dan SDK melalui CDN. `assets/app.js` menyediakan klien Supabase, konteks sesi, navigasi dan utilitas bersama. `assets/theme.css` dan `assets/blend-legacy.css` menyediakan gaya bersama. `app-nav.js` memperbarui sidebar lama jika elemennya tersedia. Browser mengakses Supabase Auth dan database secara langsung. Tidak ditemukan server aplikasi terpisah atau konfigurasi build dalam workspace. SQL workflow tersedia sebagai berkas referensi, status penerapannya belum diketahui.

## Prosedur kerja agen
1. Baca panduan ini dan panduan lokal yang berlaku sebelum mengubah kode.
2. Periksa halaman, utilitas, tabel dan dependensi antarmodul yang terdampak.
3. Jelaskan berkas yang akan diubah dan alasannya sebelum perubahan.
4. Buat perubahan sekecil mungkin. Pertahankan fungsi yang berjalan dan jangan menghapus fitur.
5. Jalankan pemeriksaan atau pengujian yang tersedia dan aman. Laporkan hasil, keterbatasan serta masalah secara jujur.
6. Jangan mengubah skema, memasang dependensi, menjalankan migrasi atau melakukan deployment tanpa persetujuan yang sesuai.

## Standar pengembangan
1. **Frontend** — Pertahankan HTML, CSS dan JavaScript yang ada. Gunakan utilitas bersama bila cocok, periksa pemuatan skrip dan hindari duplikasi baru.
2. **Backend** — Supabase menangani Auth dan akses data. Jangan menambah server atau mengganti framework tanpa kebutuhan yang disepakati. Tangani hasil dan error setiap operasi.
3. **Database** — Periksa skema dan kebijakan RLS aktual sebelum perubahan. Batasi kueri menurut toko dan gunakan kolom eksplisit bila memungkinkan. Rancang migrasi yang ditinjau, dampak data dan pemulihan sebelum penerapan.
4. **Auth dan otorisasi** — Gunakan sesi Supabase dan profil pengguna. Pemeriksaan UI hanya membantu navigasi. Terapkan izin per peran dan isolasi toko di database. Tolak akses saat profil atau peran tidak valid.
5. **Keamanan** — Jangan menyimpan kunci rahasia atau token dalam kode dan log. Kunci publik Supabase bukan pengganti RLS. Tinjau akses lintas toko, hak minimum, kebijakan tabel dan permukaan XSS.
6. **UI/UX** — Ikuti tema yang ada, gunakan hierarki jelas, tata letak responsif serta status memuat, kosong, gagal dan berhasil. Cegah pengiriman formulir ganda.
7. **Kode** — Gunakan nama bermakna, fungsi kecil dan pola lokal yang konsisten. Hindari refaktor luas saat memperbaiki satu masalah.
8. **Error dan logging** — Tampilkan pesan yang dapat ditindaklanjuti. Catat konteks teknis secukupnya tanpa kata sandi, token atau data pribadi sensitif.
9. **Validasi** — Validasi tipe, rentang, jumlah dan relasi input. Gunakan `textContent` untuk teks dan lakukan escaping sesuai konteks jika perlu HTML. Validasi penting juga harus ditegakkan di database.
10. **Pengujian** — Uji alur normal, gagal, batas nilai dan akses antarperan/toko. Belum ditemukan suite pengujian aplikasi yang terkonfigurasi. Catat pemeriksaan manual dan jangan menyatakan tes lulus tanpa menjalankannya.
11. **Dependensi** — Periksa pemakaian dan versi CDN sebelum mengusulkan tambahan. Pertimbangkan versi tetap dan integritas sumber eksternal. Jangan memasang paket tanpa persetujuan.
12. **Git** — Periksa status dan perubahan pengguna terlebih dahulu jika repositori tersedia. Hindari reset atau penghapusan perubahan pengguna. Gunakan commit terfokus jika diminta.
13. **Dokumentasi** — Gunakan bahasa Indonesia. Bedakan temuan kode, asumsi, rekomendasi dan hasil verifikasi. Perbarui roadmap bila bukti berubah.
14. **Performa** — Batasi kolom dan baris kueri, pertimbangkan paginasi serta hindari render berulang. Ukur sebelum mengoptimalkan.
15. **Aksesibilitas** — Pakai label input, elemen semantik, fokus terlihat, navigasi keyboard dan kontras memadai. Periksa fokus dialog dan pengumuman status.
16. **Debugging** — Reproduksi dengan data uji yang diizinkan, periksa konsol dan respons SDK, telusuri alur serta kebijakan terkait. Jangan mengubah data produksi untuk diagnosis.
17. **Deployment** — Belum ditemukan pipeline aplikasi. Untuk rilis yang disetujui, verifikasi konfigurasi, tes, cadangan, rencana rollback dan pemeriksaan setelah rilis. Jangan melakukan deployment tanpa izin.
18. **Definition of Done** — Lingkup terpenuhi, fungsi lama diperiksa, akses dan validasi ditinjau, pengujian serta keterbatasan dilaporkan, dokumentasi sesuai perubahan dan tidak ada rahasia baru.
