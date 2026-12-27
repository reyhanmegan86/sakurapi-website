# SakuRapi Official Website

Frontend starter website untuk SakuRapi menggunakan Next.js, React, TypeScript, Tailwind CSS, dan Lucide icons.

## Menjalankan di Windows

1. Install Node.js versi LTS dari https://nodejs.org/
2. Extract folder project.
3. Buka folder `sakurapi-website` di Cursor atau VS Code.
4. Buka terminal dan jalankan:

```bash
npm install
npm run dev
```

5. Buka http://localhost:3000

## Catatan penting

- Website ini adalah prototype frontend; belum terhubung ke Supabase, sistem admin, analytics, dan distribusi lewat App Store.
- Angka pada mockup ponsel adalah data ilustrasi, bukan data pengguna.
- Link App Store/TestFlight belum ditambahkan karena URL distribusi belum tersedia.
- Alamat `halo@sakurapi.app` di FAQ adalah placeholder dan harus diganti dengan email dukungan resmi sebelum website dipublikasikan.
- Data finansial aplikasi diketahui disimpan lokal pada perangkat. Jangan menghubungkan data transaksi pribadi ke website tanpa keputusan arsitektur dan persetujuan pengguna yang jelas.

## Tahap berikutnya

1. Ganti mockup ilustratif dengan screenshot aplikasi asli.
2. Tetapkan metode distribusi iOS (App Store atau TestFlight).
3. Buat proyek Supabase terpisah untuk konten website dan akun admin.
4. Implementasikan dashboard admin, manajemen versi, changelog, dan FAQ.
5. Tambahkan kebijakan privasi, syarat penggunaan, dan kanal dukungan resmi.

## File unduhan

File APK Android tetap disimpan lokal di `public/downloads/SakuRapi.apk`, tetapi sengaja dikecualikan dari Git karena ukurannya melebihi batas 100 MB GitHub. Website mengambil APK dari GitHub Releases melalui URL unduhan rilis terbaru. IPA tetap disajikan dari folder `public/downloads/` seperti sebelumnya. Sideloadly diunduh pengguna dari https://sideloadly.io.

### Menerbitkan APK Android

1. Buka repository GitHub: https://github.com/reyhanmegan86/sakurapi-website.
2. Buka **Releases** lalu pilih **Create a new release** (atau buka https://github.com/reyhanmegan86/sakurapi-website/releases/new).
3. Buat tag, misalnya `v1.0.0`, dan judul `SakuRapi v1.0.0`.
4. Pada bagian **Attach binaries**, unggah `public/downloads/SakuRapi.apk` dari komputer.
5. Pastikan nama file yang diunggah tepat `SakuRapi.apk`, lalu pilih **Publish release**.
6. Tombol Android di website otomatis mengarah ke file APK pada release terbaru. URL yang dipakai adalah `https://github.com/reyhanmegan86/sakurapi-website/releases/latest/download/SakuRapi.apk`.

Untuk versi aplikasi berikutnya, unggah APK baru dengan nama yang sama ke release baru dan naikkan tag (misalnya `v1.0.1`). Perbarui teks versi/ukuran pada daftar `downloads` di `app/page.tsx` bila diperlukan.

**Penting:** `.gitignore` mencegah APK masuk ke commit baru, tetapi tidak menghapus APK dari commit Git yang sudah pernah dibuat. Jika push masih ditolak karena riwayat commit lama berisi APK, ikuti langkah pembersihan riwayat Git yang diberikan secara terpisah sebelum push ulang.
