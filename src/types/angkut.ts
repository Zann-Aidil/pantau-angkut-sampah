export type HariOperasi =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu";

export type StatusArmada = "Sesuai Jadwal" | "Sedang Mengangkut" | "Terlambat";

export interface JadwalRuteMentah {
  id: string;
  kodeWilayah: string;
  kelurahan: string;
  titikKumpul: string;
  nomorLambung: string;
  petugasSopir: string;
  hari: HariOperasi[];
  statusArmada: StatusArmada;
  keteranganLapangan?: string;
}

export interface JadwalRuteTerbaca extends JadwalRuteMentah {
  namaKecamatan: string;
  labelZona: string;
  rentangJamAngkut: string;
}

export interface LaporanTumpukan {
  id: string;
  kodeWilayah: string;
  namaPelapor: string;
  lokasiPatokan: string;
  perkiraanVolume: "1 sampai 2 karung" | "Gerobak penuh" | "Menutup bahu jalan";
  catatanTambahan: string;
  waktuLapor: string;
  statusTindakLanjut: "Menunggu Verifikasi" | "Dijadwalkan Angkut";
}
