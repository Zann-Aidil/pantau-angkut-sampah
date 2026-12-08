# Arah Desain Antarmuka: Pantau Angkut Sampah

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

## Pembacaan Produk (Design Read)
Aplikasi ini berfungsi sebagai papan informasi publik untuk warga kelurahan dan petugas lapangan yang memeriksa jam keberangkatan truk sampah serta melaporkan tumpukan liar. Tampilan dirancang menyerupai papan pengumuman operasional kecamatan yang ringkas, kontras tinggi di layar ponsel luar ruangan, dan langsung membuka tabel rute tanpa seksi promosi.

## Alasan Keputusan Visual (Satu Baris per Keputusan)
- Latar abu batu muda (`#F4F6F8`) dengan permukaan kartu putih (`#FFFFFF`) memisahkan blok saringan, tabel jadwal, dan daftar laporan tanpa memerlukan bayangan tebal.
- Warna inti biru dinas (`#184E77`) dipakai hanya pada garis kepala halaman, indikator fokus papan ketik, dan tombol kirim laporan utama dengan kontras di atas 8:1 terhadap teks putih.
- Warna aksen jingga tanah (`#FFF4E5` dengan teks `#7C2D12`) digunakan khusus menandai keterlambatan armada dan status laporan menunggu tindak lanjut.
- Garis tepi kontrol formulir menggunakan abu tua (`#64748B`) agar memenuhi rasio kontras non-teks di atas 3:1 terhadap bidang putih.
- Tipografi sans-serif sistem dipadukan dengan label kode wilayah monospace (`MDN-01-A`) agar sandi sektor mudah dipindai berdampingan dengan nama kelurahan.
- Tata letak mengikuti `RHYTHM 2`: bilah saringan empat kolom dan tabel rute lebar penuh di bagian atas, diikuti pembagian asimetris 5:7 antara formulir pelaporan dan daftar laporan warga di bagian bawah.
- Gerak mengikuti `MOTION 1` tanpa animasi masuk atau indikator berkedip terus-menerus, serta mematuhi pengaturan `prefers-reduced-motion`.
