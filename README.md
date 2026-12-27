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

File APK (Android 1.0.0) dan IPA ada di `public/downloads/`. Link versi web ada di konstanta `WEB_APP` pada `app/page.tsx`. APK berukuran 113 MB; beberapa hosting/Git menolak file di atas 100 MB. Sideloadly diunduh pengguna dari https://sideloadly.io. Untuk versi baru, ganti filenya lalu perbarui teks versi dan ukuran di `app/page.tsx`.
