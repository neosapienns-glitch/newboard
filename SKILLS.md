# Standar kompetensi NEWBOARD

Standar berikut berlaku untuk pengembangan HTML, CSS, JavaScript browser dan Supabase. Praktik yang belum tersedia merupakan sasaran, bukan klaim implementasi.

## SKILL 01 — Software Architecture
- **Tujuan** — Menjaga batas modul POS dan back office.
- **Kapan** — Saat mengubah alur lintas halaman.
- **Kompetensi** — Memahami modul HTML, utilitas global dan aliran data Supabase.
- **Standar** — Gunakan `assets/app.js` untuk fungsi bersama yang relevan.
- **Pemeriksaan** — Telusuri pemanggil, navigasi dan tabel terkait.
- **Keberhasilan** — Perubahan tidak memutus halaman lain.

## SKILL 02 — Frontend Development
- **Tujuan** — Menjaga antarmuka dan interaksi konsisten.
- **Kapan** — Saat mengubah HTML, CSS atau JavaScript.
- **Kompetensi** — DOM, event, async/await dan Tailwind.
- **Standar** — Gunakan tema bersama, hindari duplikasi dan tangani status UI.
- **Pemeriksaan** — Periksa konsol dan interaksi pada ukuran layar berbeda.
- **Keberhasilan** — Form dan navigasi berfungsi tanpa error konsol.

## SKILL 03 — Backend Development
- **Tujuan** — Menjaga operasi layanan data.
- **Kapan** — Saat memakai Supabase Auth atau kueri.
- **Kompetensi** — SDK Supabase, operasi asinkron dan aturan database.
- **Standar** — Periksa error setiap operasi dan tegakkan aturan penting di server/database.
- **Pemeriksaan** — Telusuri kegagalan jaringan serta izin akses.
- **Keberhasilan** — Operasi gagal secara aman dan memberi pesan jelas.

## SKILL 04 — Database Engineering
- **Tujuan** — Menjaga konsistensi data transaksi.
- **Kapan** — Saat meninjau kueri atau usulan skema.
- **Kompetensi** — PostgreSQL, relasi, indeks, RLS dan SQL.
- **Standar** — Analisis skema aktual dan dampak sebelum migrasi.
- **Pemeriksaan** — Periksa relasi, filter toko dan rencana kueri bila tersedia.
- **Keberhasilan** — Integritas dan isolasi data terverifikasi.

## SKILL 05 — Authentication & Authorization
- **Tujuan** — Membatasi akses sesuai pengguna dan toko.
- **Kapan** — Pada login, pemuatan profil dan operasi terlindungi.
- **Kompetensi** — Sesi Supabase, profil, peran dan RLS.
- **Standar** — Tolak profil tidak valid dan tegakkan izin di database.
- **Pemeriksaan** — Uji sesi kedaluwarsa serta akses lintas peran dan toko.
- **Keberhasilan** — Akses tidak sah ditolak oleh layanan data.

## SKILL 06 — Application Security
- **Tujuan** — Mengurangi risiko kebocoran dan injeksi.
- **Kapan** — Pada setiap aliran input dan keluaran.
- **Kompetensi** — XSS, hak minimum dan pengelolaan kunci.
- **Standar** — Hindari HTML dari input tanpa escaping dan jangan ekspos kunci rahasia.
- **Pemeriksaan** — Tinjau penggunaan `innerHTML`, konfigurasi dan kebijakan RLS.
- **Keberhasilan** — Input tidak dieksekusi dan data dibatasi sesuai izin.

## SKILL 07 — UI/UX Engineering
- **Tujuan** — Membuat alur kerja mudah dipahami.
- **Kapan** — Saat merancang form, tabel dan dialog.
- **Kompetensi** — Hierarki visual, umpan balik dan desain interaksi.
- **Standar** — Ikuti tema dan tampilkan status memuat, kosong, gagal dan berhasil.
- **Pemeriksaan** — Tinjau alur utama serta pembatalan.
- **Keberhasilan** — Pengguna memahami status dan tindakan berikutnya.

## SKILL 08 — Responsive Web Design
- **Tujuan** — Mendukung layar kasir dan perangkat mobile.
- **Kapan** — Saat mengubah tata letak.
- **Kompetensi** — CSS media query, grid, flex dan kelas responsif Tailwind.
- **Standar** — Hindari lebar tetap yang memotong kontrol.
- **Pemeriksaan** — Cek layar sempit, tablet dan desktop.
- **Keberhasilan** — Kontrol utama dapat dipakai tanpa terpotong.

## SKILL 09 — API Development
- **Tujuan** — Menggunakan layanan Supabase secara konsisten.
- **Kapan** — Saat menambah kueri atau operasi tulis.
- **Kompetensi** — Filter, seleksi kolom, insert dan update SDK.
- **Standar** — Batasi data menurut toko dan tangani respons error.
- **Pemeriksaan** — Tinjau filter dan perilaku ketika data kosong.
- **Keberhasilan** — Respons sesuai kebutuhan dan tidak membocorkan data.

## SKILL 10 — Performance Optimization
- **Tujuan** — Menjaga halaman responsif.
- **Kapan** — Saat render atau kueri lambat.
- **Kompetensi** — Pengukuran jaringan, DOM dan ukuran respons.
- **Standar** — Ukur dahulu lalu batasi data dan render yang tidak diperlukan.
- **Pemeriksaan** — Bandingkan waktu muat dan jumlah permintaan.
- **Keberhasilan** — Perbaikan terukur tanpa regresi fungsi.

## SKILL 11 — Automated Testing
- **Tujuan** — Mendeteksi regresi secara berulang.
- **Kapan** — Saat menambah atau memperbaiki perilaku.
- **Kompetensi** — Pengujian fungsi JS, integrasi dan alur browser.
- **Standar** — Belum ada suite aplikasi terkonfigurasi yang ditemukan. Usulkan alat sebelum memasang.
- **Pemeriksaan** — Cakup kasus normal, batas dan kegagalan izin.
- **Keberhasilan** — Hasil pengujian dapat diulang dan dicatat.

## SKILL 12 — Debugging & Error Handling
- **Tujuan** — Menemukan penyebab kegagalan.
- **Kapan** — Saat operasi gagal atau hasil tidak sesuai.
- **Kompetensi** — DevTools, konsol dan respons Supabase.
- **Standar** — Gunakan data uji berizin dan log tanpa rahasia.
- **Pemeriksaan** — Reproduksi dan telusuri jalur error.
- **Keberhasilan** — Penyebab diketahui dan kegagalan ditangani.

## SKILL 13 — Git & Version Control
- **Tujuan** — Menjaga riwayat perubahan.
- **Kapan** — Sebelum dan sesudah mengubah berkas.
- **Kompetensi** — Status, diff dan commit Git.
- **Standar** — Periksa perubahan pengguna; jangan reset tanpa izin.
- **Pemeriksaan** — Pastikan diff terbatas pada lingkup tugas.
- **Keberhasilan** — Perubahan dapat ditinjau jika Git tersedia.

## SKILL 14 — Deployment & DevOps
- **Tujuan** — Menyiapkan rilis yang dapat dipulihkan.
- **Kapan** — Saat rilis disetujui.
- **Kompetensi** — Hosting statis, konfigurasi Supabase dan rollback.
- **Standar** — Verifikasi lingkungan, tes dan cadangan sebelum rilis.
- **Pemeriksaan** — Periksa alur login dan transaksi pada lingkungan uji.
- **Keberhasilan** — Rilis terverifikasi dengan prosedur pemulihan.

## SKILL 15 — Technical Documentation
- **Tujuan** — Menjaga pengetahuan proyek akurat.
- **Kapan** — Saat arsitektur atau prosedur berubah.
- **Kompetensi** — Membaca kode dan menulis Markdown.
- **Standar** — Gunakan bahasa Indonesia dan pisahkan fakta dari rencana.
- **Pemeriksaan** — Cocokkan nama berkas dan bukti kode.
- **Keberhasilan** — Dokumentasi dapat ditelusuri ke implementasi.

## SKILL 16 — Accessibility
- **Tujuan** — Mendukung berbagai cara berinteraksi.
- **Kapan** — Pada semua perubahan UI.
- **Kompetensi** — HTML semantik, keyboard, fokus dan ARIA.
- **Standar** — Beri label kontrol dan kelola fokus dialog.
- **Pemeriksaan** — Navigasi dengan keyboard dan periksa kontras.
- **Keberhasilan** — Alur utama dapat digunakan tanpa tetikus.

## SKILL 17 — Data Integrity & Backup
- **Tujuan** — Melindungi data operasional.
- **Kapan** — Saat merancang transaksi atau pemulihan.
- **Kompetensi** — Constraint PostgreSQL, cadangan dan pemulihan.
- **Standar** — Analisis transaksi majemuk dan rencana pemulihan sebelum perubahan.
- **Pemeriksaan** — Verifikasi konsistensi dan uji pemulihan di lingkungan terpisah.
- **Keberhasilan** — Data dapat dipulihkan dan diverifikasi.

## SKILL 18 — Monitoring & Maintenance
- **Tujuan** — Menjaga layanan dapat dipantau.
- **Kapan** — Saat meninjau gangguan atau rilis.
- **Kompetensi** — Log layanan Supabase dan metrik browser.
- **Standar** — Pantau error tanpa menyimpan token atau data sensitif.
- **Pemeriksaan** — Tinjau gejala, frekuensi dan dampak.
- **Keberhasilan** — Gangguan dapat ditelusuri dan tindak lanjut tercatat.
