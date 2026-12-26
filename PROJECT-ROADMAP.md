# Roadmap NEWBOARD

## Status terbaru

Empat migrasi lanjutan telah diterapkan ke multidb. Keberadaan fungsi dan kebijakan dikonfirmasi melalui katalog. Frontend belum diterbitkan dan verifikasi alur bisnis masih diperlukan.

Koneksi multidb sudah tersedia dan migrasi pengamanan RLS serta pembatas toko aktif telah diterapkan. Pembaruan undangan staf, pembayaran bon atomik, pembacaan menu dan pembatas peran masih berupa perubahan workspace beserta SQL yang belum diterapkan. Aplikasi belum siap dinyatakan siap produksi. Lihat [panduan kesiapan rilis](NEWBOARD-KESIAPAN-RILIS.md) untuk urutan penerapan, pemulihan dan pekerjaan tersisa. Catatan audit di bawah mencatat kondisi pada tahap sebelumnya.

## Dasar penilaian
Audit statis workspace mencakup halaman HTML, skrip bersama, CSS dan SQL. Tidak ada akses terverifikasi ke database aktif, akun uji atau lingkungan deployment. Fitur di bawah adalah implementasi yang terlihat di kode, belum bukti keberhasilan operasional. Tidak ada migrasi atau deployment yang dijalankan.

Prioritas P0 berarti kritis, P1 tinggi, P2 sedang. Status TODO menunggu pengerjaan, IN PROGRESS sedang dikerjakan, DONE selesai dengan bukti, BLOCKED menunggu prasyarat. Checklist dicentang hanya untuk pekerjaan DONE.

## Inventaris dan temuan
- Halaman mencakup login, registrasi, reset kata sandi, dashboard, POS, pesanan pending, master agen/barang/harga, stok masuk/opname, buku kas, bon agen/supplier, laporan, pengaturan, serta panel superadmin.
- `bon_karyawan.html` memuat alur bon dan pemeriksaan pengiriman. Sebagian tujuan navigasi seperti `dashboard_karyawan.html`, `laporan_karyawan.html`, `stok_masuk_karyawan.html` dan `buku_kas_karyawan.html` tidak ditemukan di root.
- Pemeriksaan referensi HTML lokal juga menemukan `payroll.html`, `indek.html`, `gloss.css` dan `manifest.js` yang tidak ditemukan pada lokasi rujukannya. Perlu konfirmasi apakah rujukan masih digunakan atau berkas berada di lingkungan lain.
- `super_admin.html` dan `superadmin.html` sama-sama tersedia. Peran masing-masing perlu dikonfirmasi sebelum konsolidasi.
- `assets/app.js` memberi fallback peran Admin bila profil tidak tersedia. Risiko akses UI dan perilaku kueri perlu ditinjau bersama RLS aktual.
- SQL workflow memuat kebijakan RLS checklist pengiriman. Cakupan kebijakan tabel lain dan penerapan SQL belum diketahui. Pemeriksaan status menggunakan pencocokan peran berbasis pola.
- Ketergantungan CDN meliputi Tailwind, Supabase SDK, Lucide dan pada beberapa halaman html2canvas. Sebagian versi tidak dipatok penuh.
- Tidak ditemukan konfigurasi pengujian, linting, build atau pipeline aplikasi di root. Git tidak mengenali workspace sebagai repositori saat audit.
- HTML memuat banyak skrip inline dan penggunaan innerHTML perlu ditinjau untuk data dinamis. Belum ada bukti eksploitasi.
- Istilah dan kebutuhan bisnis SIFAHMI perlu dikonfirmasi kepada pemilik bisnis.

## Fase 0 — Project Audit
- Hasil pemeriksaan lanjutan tersedia di `AUDIT-PRIORITAS.md`. Pemeriksaan lokal dijalankan dengan `node --test qa/newboard.test.cjs` dan menghasilkan 23 lulus serta 1 gagal.
- [x] **F0-01** Inventaris struktur dan teknologi · P0 · DONE · Dependensi tidak ada · Penerimaan: halaman, aset, SQL dan dependensi tercatat. Bukti: pemeriksaan berkas dan referensi skrip workspace.
- [ ] **F0-02** Verifikasi fungsi dan tautan · P0 · IN PROGRESS · Dependensi F0-01 · Penerimaan: alur utama dan tautan diuji pada lingkungan uji dengan hasil tercatat. Tujuan yang hilang dinonaktifkan dan registri aktif lulus pemeriksaan lokal.
- [ ] **F0-03** Audit keamanan dan skema aktif · P0 · BLOCKED · Dependensi akses baca skema dan akun uji berizin · Penerimaan: RLS, peran dan isolasi toko dinilai per tabel.
- [ ] **F0-04** Susun daftar utang teknis · P1 · IN PROGRESS · Dependensi F0-02, F0-03 · Penerimaan: temuan memiliki bukti, dampak dan prioritas. Temuan statis tercatat di laporan audit.

## Fase 1 — Project Foundation
- [ ] **F1-01** Tinjau struktur dan konfigurasi lingkungan · P1 · TODO · Dependensi F0-01 · Penerimaan: konvensi dan konfigurasi publik terdokumentasi.
- [ ] **F1-02** Usulkan linting dan formatting · P1 · TODO · Dependensi persetujuan alat, F1-01 · Penerimaan: aturan sesuai JS/HTML disepakati.
- [ ] **F1-03** Standarkan error dan logging · P1 · TODO · Dependensi F0-04 · Penerimaan: kegagalan ditangani tanpa data sensitif dan tercatat dalam panduan.

## Fase 2 — Application Architecture
- [ ] **F2-01** Petakan modul, routing dan navigasi · P1 · IN PROGRESS · Dependensi F0-02 · Penerimaan: setiap tautan dan halaman memiliki status terverifikasi. Registri diperiksa secara lokal.
- [ ] **F2-02** Evaluasi utilitas bersama dan state · P2 · TODO · Dependensi F2-01 · Penerimaan: batas modul dan kebutuhan state disepakati tanpa merusak alur.
- [ ] **F2-03** Petakan kueri dan relasi data · P0 · TODO · Dependensi F0-03 · Penerimaan: peta tabel dan akses ditinjau tanpa perubahan skema.

## Fase 3 — Design System
- [ ] **F3-01** Inventaris tema dan komponen · P1 · TODO · Dependensi F2-01 · Penerimaan: tombol, form, tabel, dialog dan notifikasi memiliki acuan gaya.
- [ ] **F3-02** Evaluasi responsivitas dan aksesibilitas · P1 · TODO · Dependensi F3-01 · Penerimaan: navigasi desktop/mobile, fokus dan status UI diperiksa.
- [ ] **F3-03** Tinjau tema gelap bila relevan · P2 · TODO · Dependensi persetujuan kebutuhan · Penerimaan: keputusan dan alasannya tercatat.

## Fase 4 — Core Business Features
- [ ] **F4-01** Konfirmasi ruang lingkup SIFAHMI · P0 · BLOCKED · Dependensi klarifikasi pemilik bisnis · Penerimaan: istilah, alur dan batas bisnis disetujui.
- [ ] **F4-02** Inventarisasi kelengkapan fitur dan dependensi · P1 · TODO · Dependensi F0-02, F4-01 · Penerimaan: fitur teruji, parsial dan kebutuhan disetujui terpisah.
- [ ] **F4-03** Susun urutan pengembangan · P1 · TODO · Dependensi F4-02 · Penerimaan: prioritas disetujui pemilik bisnis.

## Fase 5 — Security
- Perbaikan autentikasi frontend dan pemeriksaan panel admin telah diuji dengan klien simulasi. Verifikasi RLS dan pengujian akses nyata masih menunggu lingkungan uji.
- Perbaikan penanganan error dan filter toko pada alur P0 telah diterapkan. Transaksi atomik lintas tabel serta penyediaan peran yang aman masih memerlukan analisis skema dan RLS aktif. Lihat `AUDIT-PRIORITAS.md`.
- [ ] **F5-01** Verifikasi autentikasi dan peran · P0 · TODO · Dependensi F0-03 · Penerimaan: profil tidak valid dan akses lintas toko ditolak pada layanan data.
- [ ] **F5-02** Tinjau validasi, RLS dan konfigurasi · P0 · TODO · Dependensi F0-03, F2-03 · Penerimaan: kasus akses dan input tidak sah diuji.
- [ ] **F5-03** Evaluasi kebutuhan audit log · P1 · TODO · Dependensi F5-01 · Penerimaan: peristiwa, retensi dan akses log disepakati.

## Fase 6 — Quality Assurance
- Pemeriksaan lokal dilanjutkan untuk perbaikan P1. Lihat `AUDIT-PRIORITAS.md` untuk perubahan dan batas verifikasi.
- [ ] **F6-01** Rancang pengujian unit dan integrasi · P1 · TODO · Dependensi F1-02 · Penerimaan: kasus normal, batas dan gagal dapat diulang.
- [ ] **F6-02** Uji alur browser, responsif dan aksesibilitas · P1 · TODO · Dependensi F0-02, F3-02 · Penerimaan: hasil per ukuran layar dan keyboard dicatat.
- [ ] **F6-03** Uji keamanan berbasis peran · P0 · TODO · Dependensi F5-01, F5-02 · Penerimaan: akses tidak sah ditolak dengan akun uji terpisah.

## Fase 7 — Performance
- [ ] **F7-01** Ukur waktu muat dan Core Web Vitals · P2 · TODO · Dependensi lingkungan uji · Penerimaan: baseline tercatat per halaman utama.
- [ ] **F7-02** Evaluasi kueri, API dan aset · P2 · TODO · Dependensi F7-01, F2-03 · Penerimaan: rekomendasi didukung pengukuran dan uji regresi.

## Fase 8 — Production Readiness
- [ ] **F8-01** Susun konfigurasi dan pipeline rilis · P1 · TODO · Dependensi F6-01, F6-03 · Penerimaan: prosedur rilis dan rollback ditinjau.
- [ ] **F8-02** Susun strategi migrasi dan pemulihan · P0 · TODO · Dependensi F0-03 · Penerimaan: cadangan dan pemulihan diuji di lingkungan terpisah.
- [ ] **F8-03** Siapkan monitoring dan panduan operasional · P1 · TODO · Dependensi F8-01 · Penerimaan: penanggung jawab, log dan prosedur insiden tercatat.

## Fase 9 — Continuous Improvement
- [ ] **F9-01** Kelola umpan balik, bug dan evaluasi performa · P2 · TODO · Dependensi F6-02, F7-01 · Penerimaan: temuan memiliki pemilik dan prioritas.
- [ ] **F9-02** Tinjau usulan fitur berikutnya · P2 · TODO · Dependensi F4-03 · Penerimaan: hanya kebutuhan yang disetujui masuk rencana kerja.
