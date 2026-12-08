"use client";

import React, { useState } from "react";
import { JadwalRuteTerbaca, LaporanTumpukan } from "@/types/angkut";

interface PropsFormLapor {
  pilihanWilayah: JadwalRuteTerbaca[];
  onLaporanTerkirim: (laporanBaru: LaporanTumpukan) => void;
}

export default function FormLaporTumpukan({
  pilihanWilayah,
  onLaporanTerkirim,
}: PropsFormLapor) {
  const [kodeWilayah, setKodeWilayah] = useState(
    pilihanWilayah[0]?.kodeWilayah ?? "MDN-01-A"
  );
  const [namaPelapor, setNamaPelapor] = useState("");
  const [lokasiPatokan, setLokasiPatokan] = useState("");
  const [perkiraanVolume, setPerkiraanVolume] =
    useState<LaporanTumpukan["perkiraanVolume"]>("1 sampai 2 karung");
  const [catatanTambahan, setCatatanTambahan] = useState("");

  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [pesanGalat, setPesanGalat] = useState<string | null>(null);
  const [pesanSukses, setPesanSukses] = useState<string | null>(null);

  async function tanganiSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesanGalat(null);
    setPesanSukses(null);
    setSedangMengirim(true);

    try {
      const respon = await fetch("/api/laporan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kodeWilayah,
          namaPelapor,
          lokasiPatokan,
          perkiraanVolume,
          catatanTambahan,
        }),
      });

      const hasil = await respon.json();

      if (!respon.ok) {
        setPesanGalat(
          hasil.pesan ?? "Laporan gagal disimpan. Periksa kembali isian formulir Anda."
        );
        return;
      }

      onLaporanTerkirim(hasil.data as LaporanTumpukan);
      setNamaPelapor("");
      setLokasiPatokan("");
      setCatatanTambahan("");
      setPesanSukses(
        `Laporan ${hasil.data.id} tercatat dan diteruskan ke koordinator pengangkutan sektor ${hasil.data.kodeWilayah}.`
      );
    } catch {
      setPesanGalat(
        "Tidak dapat menghubungi endpoint /api/laporan. Pastikan server lokal Next.js masih berjalan."
      );
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <form
      onSubmit={tanganiSubmit}
      className="rounded border border-[#CBD5E1] bg-white p-5"
      noValidate
    >
      <h2 className="text-lg font-bold text-tinta">Lapor Tumpukan Sampah Belum Terangkut</h2>
      <p className="mt-1 text-sm text-tintaRedup">
        Gunakan formulir ini apabila terdapat titik tumpukan liar atau kontainer penuh di luar jam rute rutin.
      </p>

      {pesanGalat ? (
        <div
          role="alert"
          className="mt-4 rounded border border-[#991B1B] bg-[#FEE2E2] p-3 text-sm font-medium text-[#991B1B]"
        >
          Galat pengiriman: {pesanGalat}
        </div>
      ) : null}

      {pesanSukses ? (
        <div
          role="status"
          className="mt-4 rounded border border-[#14532D] bg-[#DCFCE7] p-3 text-sm font-medium text-[#14532D]"
        >
          {pesanSukses}
        </div>
      ) : null}

      <div className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="input-kode-wilayah"
            className="mb-1 block text-sm font-semibold text-tinta"
          >
            Sektor Kecamatan
          </label>
          <select
            id="input-kode-wilayah"
            value={kodeWilayah}
            onChange={(e) => setKodeWilayah(e.target.value)}
            className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
            required
          >
            {pilihanWilayah.map((item) => (
              <option key={item.id} value={item.kodeWilayah}>
                {item.kodeWilayah} : {item.namaKecamatan} ({item.kelurahan})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="input-nama-pelapor"
            className="mb-1 block text-sm font-semibold text-tinta"
          >
            Nama Pelapor
          </label>
          <input
            id="input-nama-pelapor"
            type="text"
            value={namaPelapor}
            onChange={(e) => setNamaPelapor(e.target.value)}
            placeholder="Masukkan nama lengkap warga"
            className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
            required
          />
        </div>

        <div>
          <label
            htmlFor="input-lokasi-patokan"
            className="mb-1 block text-sm font-semibold text-tinta"
          >
            Alamat dan Patokan Lokasi
          </label>
          <input
            id="input-lokasi-patokan"
            type="text"
            value={lokasiPatokan}
            onChange={(e) => setLokasiPatokan(e.target.value)}
            placeholder="Contoh: Sebelah gardu listrik Gang Mawar No. 12"
            className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
            required
          />
        </div>

        <div>
          <label
            htmlFor="input-volume"
            className="mb-1 block text-sm font-semibold text-tinta"
          >
            Perkiraan Volume Tumpukan
          </label>
          <select
            id="input-volume"
            value={perkiraanVolume}
            onChange={(e) =>
              setPerkiraanVolume(
                e.target.value as LaporanTumpukan["perkiraanVolume"]
              )
            }
            className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
          >
            <option value="1 sampai 2 karung">1 sampai 2 karung</option>
            <option value="Gerobak penuh">Gerobak penuh</option>
            <option value="Menutup bahu jalan">Menutup bahu jalan</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="input-catatan"
            className="mb-1 block text-sm font-semibold text-tinta"
          >
            Keterangan Kondisi (Opsional)
          </label>
          <textarea
            id="input-catatan"
            rows={3}
            value={catatanTambahan}
            onChange={(e) => setCatatanTambahan(e.target.value)}
            placeholder="Contoh: Sampah basah pasar mulai mengeluarkan bau di dekat selokan"
            className="w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
          />
        </div>

        <button
          type="submit"
          disabled={sedangMengirim}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded border border-dinas bg-dinas px-4 py-2.5 text-sm font-semibold text-white hover:bg-dinasTekan disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sedangMengirim ? "Mengirim Laporan Warga..." : "Kirim Laporan Tumpukan"}
        </button>
      </div>
    </form>
  );
}
