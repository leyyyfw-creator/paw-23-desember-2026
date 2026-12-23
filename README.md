# PAW - 23 Desember 2026

Project React untuk tugas Praktikum Aplikasi Web (PAW).

## Fitur
- Login melalui API Express.
- Menampilkan daftar fakultas dari `GET /api/fakultas`.
- Pencarian fakultas berdasarkan nama.
- Menghapus data dengan Axios `DELETE /api/fakultas/:id`.
- Memuat ulang daftar setelah penghapusan berhasil.
- Notifikasi berhasil dan gagal.

## Menjalankan
1. Jalankan backend Express dan MongoDB pada `http://localhost:3000`.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Login menggunakan akun yang tersedia di database backend.
5. Buka halaman Daftar Fakultas.

Base URL Axios dapat diubah di `src/utils/http.js`.
