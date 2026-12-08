import { JadwalRuteMentah, JadwalRuteTerbaca } from "@/types/angkut";

const PETA_KECAMATAN: Record<string, string> = {
  "01": "Medan Kota",
  "02": "Medan Sunggal",
  "03": "Medan Denai",
  "04": "Medan Barat",
  "05": "Medan Johor",
};

const PETA_ZONA: Record<string, { labelZona: string; rentangJamAngkut: string }> = {
  A: {
    labelZona: "Zona A (Jalur Pasar dan Protokol)",
    rentangJamAngkut: "05.30 sampai 07.30 WIB",
  },
  B: {
    labelZona: "Zona B (Permukiman Warga)",
    rentangJamAngkut: "07.30 sampai 10.00 WIB",
  },
  C: {
    labelZona: "Zona C (Kontainer Komunal TPS)",
    rentangJamAngkut: "13.30 sampai 16.00 WIB",
  },
};

export function terjemahkanKodeWilayah(kodeWilayah: string): {
  namaKecamatan: string;
  labelZona: string;
  rentangJamAngkut: string;
} {
  const bagian = kodeWilayah.trim().toUpperCase().split("-");
  const awalanKota = bagian[0] ?? "";
  const nomorKecamatan = bagian[1] ?? "";
  const hurufZona = bagian[2] ?? "";

  if (awalanKota !== "MDN") {
    return {
      namaKecamatan: "Wilayah Luar Sektor Medan",
      labelZona: "Zona Umum",
      rentangJamAngkut: "Menyesuaikan penugasan lapangan",
    };
  }

  const namaKecamatan = PETA_KECAMATAN[nomorKecamatan] ?? `Sektor Kecamatan ${nomorKecamatan}`;
  const detailZona = PETA_ZONA[hurufZona] ?? {
    labelZona: `Zona ${hurufZona || "Umum"}`,
    rentangJamAngkut: "08.00 sampai 11.00 WIB",
  };

  return {
    namaKecamatan,
    labelZona: detailZona.labelZona,
    rentangJamAngkut: detailZona.rentangJamAngkut,
  };
}

export function lengkapiJadwalRute(daftarMentah: JadwalRuteMentah[]): JadwalRuteTerbaca[] {
  return daftarMentah.map((rute) => {
    const hasil = terjemahkanKodeWilayah(rute.kodeWilayah);
    return {
      ...rute,
      namaKecamatan: hasil.namaKecamatan,
      labelZona: hasil.labelZona,
      rentangJamAngkut: hasil.rentangJamAngkut,
    };
  });
}
