import { JadwalRuteMentah, LaporanTumpukan } from "@/types/angkut";

export const DAFTAR_JADWAL_AWAL: JadwalRuteMentah[] = [
  {
    id: "RT-01",
    kodeWilayah: "MDN-01-A",
    kelurahan: "Teladan Barat",
    titikKumpul: "TPS Pasar Simpang Limun",
    nomorLambung: "BK 8412 XA (Armada 04)",
    petugasSopir: "Maruli Simanjuntak",
    hari: ["Senin", "Rabu", "Jumat"],
    statusArmada: "Sesuai Jadwal",
  },
  {
    id: "RT-02",
    kodeWilayah: "MDN-02-B",
    kelurahan: "Tanjung Rejo",
    titikKumpul: "Depan Gang Abadi Jalan Setia Budi",
    nomorLambung: "BK 8190 XB (Armada 11)",
    petugasSopir: "Rizaldy Pane",
    hari: ["Selasa", "Kamis", "Sabtu"],
    statusArmada: "Sedang Mengangkut",
  },
  {
    id: "RT-03",
    kodeWilayah: "MDN-03-C",
    kelurahan: "Tegal Sari Mandala II",
    titikKumpul: "Kontainer Perumnas Mandala",
    nomorLambung: "BK 8735 XA (Armada 07)",
    petugasSopir: "Darmawan Ritonga",
    hari: ["Senin", "Selasa", "Kamis", "Sabtu"],
    statusArmada: "Terlambat",
    keteranganLapangan: "Antrean bongkar muat di TPA Terjun bertambah sekitar 45 menit.",
  },
  {
    id: "RT-04",
    kodeWilayah: "MDN-04-A",
    kelurahan: "Pulo Brayan Kota",
    titikKumpul: "Samping Jembatan Layang Brayan",
    nomorLambung: "BK 8054 XC (Armada 02)",
    petugasSopir: "Syahputra Ginting",
    hari: ["Senin", "Rabu", "Jumat"],
    statusArmada: "Sesuai Jadwal",
  },
  {
    id: "RT-05",
    kodeWilayah: "MDN-05-B",
    kelurahan: "Gedung Johor",
    titikKumpul: "Simpang Karya Wisata Ujung",
    nomorLambung: "BK 8921 XB (Armada 15)",
    petugasSopir: "Bambang Sitepu",
    hari: ["Selasa", "Kamis", "Sabtu"],
    statusArmada: "Sesuai Jadwal",
  },
];

export const LAPORAN_AWAL: LaporanTumpukan[] = [
  {
    id: "LPR-2026-101",
    kodeWilayah: "MDN-03-C",
    namaPelapor: "Fadhil Hasibuan",
    lokasiPatokan: "Dekat pagar lapangan bola Jalan Rajawali, Mandala",
    perkiraanVolume: "Gerobak penuh",
    catatanTambahan: "Tumpukan plastik rumah tangga belum terangkut sejak kemarin sore.",
    waktuLapor: "2026-10-18 07:40 WIB",
    statusTindakLanjut: "Dijadwalkan Angkut",
  },
];
