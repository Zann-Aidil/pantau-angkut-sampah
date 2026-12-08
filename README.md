# Pantau Angkut Sampah

Aplikasi web berbasis Next.js App Router dan TypeScript untuk memantau jadwal rute truk pengangkut sampah tingkat kecamatan serta mengirim laporan tumpukan sampah liar dari warga. Aplikasi ini menerjemahkan kode sektor wilayah seperti `MDN-02-B` menjadi nama kecamatan, kategori zona layanan, dan rentang jam pengangkutan.

## Tumpukan Teknologi

- Next.js 14 (App Router dan Route Handlers)
- React 18 dan TypeScript
- Tailwind CSS untuk penataan antarmuka responsif

## Fitur dan Modul Utama

- Pemetaan kode sektor (`src/lib/kodeWilayah.ts`) dari format `MDN-<kecamatan>-<zona>` ke nama kecamatan dan jam angkut armada
- Saringan jadwal berdasarkan hari operasi, status armada (`Sesuai Jadwal`, `Sedang Mengangkut`, `Terlambat`), serta pencarian nama kelurahan atau titik TPS
- Formulir pelaporan tumpukan sampah warga yang terhubung ke endpoint `GET` dan `POST` pada `/api/laporan`
- Penanganan tampilan saat data sedang dimuat, hasil pencarian kosong, maupun ketika terjadi gangguan pemanggilan API

## Cara Menjalankan Lokal

Pastikan Node.js versi 18.18 atau lebih baru sudah terpasang, lalu jalankan perintah berikut di direktori proyek:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` melalui peramban untuk melihat tabel jadwal truk dan menguji pengiriman laporan warga. Untuk memeriksa kompilasi produksi, jalankan `npm run build` diikuti `npm run start`.

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE), hak cipta (c) 2026 Fauzan Aidil Luthfi.
