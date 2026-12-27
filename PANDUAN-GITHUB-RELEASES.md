# Panduan upload APK SakuRapi ke GitHub Releases

## A. Upload APK untuk tombol download website

1. Extract ZIP project ini.
2. Buka folder `sakurapi-website/public/downloads/` dan pastikan file `SakuRapi.apk` ada.
3. Buka https://github.com/reyhanmegan86/sakurapi-website/releases/new.
4. Isi tag `v1.0.0` (atau tag versi yang sesuai) dan judul `SakuRapi v1.0.0`.
5. Seret file `SakuRapi.apk` ke bagian lampiran/binari release.
6. Pastikan nama file tepat `SakuRapi.apk`.
7. Klik **Publish release**.

Website sudah diarahkan ke URL stabil berikut:

`https://github.com/reyhanmegan86/sakurapi-website/releases/latest/download/SakuRapi.apk`

## B. Push source code website

1. Salin/perbarui file project hasil ZIP ini ke folder kerja project kamu (jangan menimpa folder `.git` jika ingin mempertahankan riwayat repository lokal).
2. Pastikan `.gitignore` berisi `public/downloads/SakuRapi.apk`.
3. Jalankan `git status --short` dan pastikan APK tidak tercantum sebagai file yang akan ditambahkan.
4. Jika GitHub masih menolak push dengan pesan file `SakuRapi.apk` melebihi 100 MB, berarti APK masih ada dalam riwayat commit lokal. `.gitignore` saja tidak menghapus riwayat tersebut. Jangan gunakan `git push --force` secara sembarangan; periksa riwayat dan cadangkan folder project terlebih dahulu.

## C. Untuk rilis APK berikutnya

Buat GitHub Release baru dengan tag versi berikutnya (misalnya `v1.0.1`) dan unggah APK dengan nama yang tetap sama: `SakuRapi.apk`. Link website menggunakan `/releases/latest/download/`, jadi akan mengikuti release terbaru.
