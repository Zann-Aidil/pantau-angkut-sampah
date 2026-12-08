"use client";

import React from "react";
import { JadwalRuteTerbaca, StatusArmada } from "@/types/angkut";

interface PropsTabelJadwal {
  daftarRute: JadwalRuteTerbaca[];
  sedangMemuat: boolean;
  pesanGalat: string | null;
  onResetFilter: () => void;
  onMuatUlang: () => void;
}

function gayaStatusArmada(status: StatusArmada): string {
  if (status === "Terlambat") {
    return "bg-aksenLatar text-aksenTeks border-aksenTeks";
  }
  if (status === "Sedang Mengangkut") {
    return "bg-[#E0F2FE] text-[#0C4A6E] border-[#0C4A6E]";
  }
  return "bg-[#DCFCE7] text-[#14532D] border-[#14532D]";
}

export default function TabelJadwalTruk({
  daftarRute,
  sedangMemuat,
  pesanGalat,
  onResetFilter,
  onMuatUlang,
}: PropsTabelJadwal) {
  if (sedangMemuat) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded border border-garis bg-white p-5 text-tinta"
      >
        <p className="font-semibold">Memuat jadwal armada pengangkut sampah...</p>
        <p className="mt-1 text-sm text-tintaRedup">
          Sedang mencocokkan kode sektor kecamatan dan status keberangkatan truk hari ini.
        </p>
      </div>
    );
  }

  if (pesanGalat) {
    return (
      <div
        role="alert"
        className="rounded border-2 border-[#991B1B] bg-[#FEE2E2] p-5 text-[#991B1B]"
      >
        <p className="font-bold">Gagal menampilkan jadwal rute pengangkutan</p>
        <p className="mt-1 text-sm">{pesanGalat}</p>
        <button
          type="button"
          onClick={onMuatUlang}
          className="mt-3 inline-flex min-h-[44px] items-center rounded border border-[#991B1B] bg-white px-4 py-2 text-sm font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
        >
          Coba Muat Ulang Jadwal
        </button>
      </div>
    );
  }

  if (daftarRute.length === 0) {
    return (
      <div
        role="status"
        className="rounded border border-aksenTeks bg-aksenLatar p-5 text-aksenTeks"
      >
        <p className="font-bold">Tidak ada rute truk yang cocok dengan saringan saat ini.</p>
        <p className="mt-1 text-sm">
          Periksa kembali pilihan hari operasi, status armada, atau kata kunci kelurahan yang dicari.
        </p>
        <button
          type="button"
          onClick={onResetFilter}
          className="mt-3 inline-flex min-h-[44px] items-center rounded border border-aksenTeks bg-white px-4 py-2 text-sm font-semibold text-aksenTeks hover:bg-[#FFFBEB]"
        >
          Tampilkan Semua Rute Kecamatan
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded border border-[#CBD5E1] bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-dinas bg-papan text-tinta">
            <th scope="col" className="px-4 py-3 font-bold">
              Sektor &amp; Kecamatan
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Kelurahan &amp; Titik Kumpul
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Hari &amp; Jam Angkut
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Armada &amp; Pengemudi
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Status Lapangan
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {daftarRute.map((rute) => (
            <tr key={rute.id} className="align-top hover:bg-[#F8FAFC]">
              <td className="px-4 py-3">
                <span className="inline-block rounded border border-garis bg-papan px-2 py-0.5 font-mono text-xs font-semibold text-tinta">
                  {rute.kodeWilayah}
                </span>
                <div className="mt-1 font-semibold text-tinta">{rute.namaKecamatan}</div>
                <div className="text-xs text-tintaRedup">{rute.labelZona}</div>
              </td>
              <td className="px-4 py-3">
                <div className="font-semibold text-tinta">{rute.kelurahan}</div>
                <div className="text-tintaRedup">{rute.titikKumpul}</div>
              </td>
              <td className="px-4 py-3">
                <div className="font-medium text-tinta">{rute.hari.join(", ")}</div>
                <div className="mt-0.5 text-xs text-tintaRedup">{rute.rentangJamAngkut}</div>
              </td>
              <td className="px-4 py-3">
                <div className="font-medium text-tinta">{rute.nomorLambung}</div>
                <div className="text-xs text-tintaRedup">Sopir: {rute.petugasSopir}</div>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block rounded border px-2.5 py-1 text-xs font-bold ${gayaStatusArmada(
                    rute.statusArmada
                  )}`}
                >
                  {rute.statusArmada}
                </span>
                {rute.keteranganLapangan ? (
                  <p className="mt-1.5 max-w-xs text-xs text-aksenTeks">
                    Catatan: {rute.keteranganLapangan}
                  </p>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
