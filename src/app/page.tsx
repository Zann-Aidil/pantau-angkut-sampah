"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { DAFTAR_JADWAL_AWAL } from "@/data/jadwalAwal";
import { lengkapiJadwalRute, terjemahkanKodeWilayah } from "@/lib/kodeWilayah";
import { HariOperasi, LaporanTumpukan, StatusArmada } from "@/types/angkut";
import TabelJadwalTruk from "@/components/TabelJadwalTruk";
import FormLaporTumpukan from "@/components/FormLaporTumpukan";

const PILIHAN_HARI: HariOperasi[] = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const PILIHAN_STATUS: StatusArmada[] = [
  "Sesuai Jadwal",
  "Sedang Mengangkut",
  "Terlambat",
];

export default function HalamanUtama() {
  const daftarJadwalLengkap = useMemo(
    () => lengkapiJadwalRute(DAFTAR_JADWAL_AWAL),
    []
  );

  const [filterHari, setFilterHari] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [kataKunci, setKataKunci] = useState<string>("");

  const [daftarLaporan, setDaftarLaporan] = useState<LaporanTumpukan[]>([]);
  const [memuatLaporan, setMemuatLaporan] = useState<boolean>(true);
  const [galatLaporan, setGalatLaporan] = useState<string | null>(null);

  const ambilLaporanWarga = useCallback(async () => {
    setMemuatLaporan(true);
    setGalatLaporan(null);
    try {
      const respon = await fetch("/api/laporan", { cache: "no-store" });
      const json = await respon.json();
      if (!respon.ok) {
        setGalatLaporan(
          json.pesan ?? "Terjadi kendala saat membaca data laporan dari server."
        );
        return;
      }
      setDaftarLaporan(json.data as LaporanTumpukan[]);
    } catch {
      setGalatLaporan(
        "Gagal memuat daftar laporan warga. Periksa koneksi jaringan lokal lalu coba muat ulang."
      );
    } finally {
      setMemuatLaporan(false);
    }
  }, []);

  useEffect(() => {
    ambilLaporanWarga();
  }, [ambilLaporanWarga]);

  const ruteTersaring = useMemo(() => {
    const kueri = kataKunci.trim().toLowerCase();
    return daftarJadwalLengkap.filter((rute) => {
      const cocokHari = filterHari
        ? rute.hari.includes(filterHari as HariOperasi)
        : true;
      const cocokStatus = filterStatus
        ? rute.statusArmada === filterStatus
        : true;
      const cocokKata = kueri
        ? rute.kelurahan.toLowerCase().includes(kueri) ||
          rute.namaKecamatan.toLowerCase().includes(kueri) ||
          rute.titikKumpul.toLowerCase().includes(kueri) ||
          rute.kodeWilayah.toLowerCase().includes(kueri)
        : true;
      return cocokHari && cocokStatus && cocokKata;
    });
  }, [daftarJadwalLengkap, filterHari, filterStatus, kataKunci]);

  function resetSemuaFilter() {
    setFilterHari("");
    setFilterStatus("");
    setKataKunci("");
  }

  function tambahLaporanKeDaftar(laporanBaru: LaporanTumpukan) {
    setDaftarLaporan((sebelumnya) => [laporanBaru, ...sebelumnya]);
  }

  const jumlahTerlambat = daftarJadwalLengkap.filter(
    (r) => r.statusArmada === "Terlambat"
  ).length;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-dinas focus:px-4 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        Lewati ke jadwal pengangkutan
      </a>

      <header className="border-b-2 border-dinas bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-bold text-tinta sm:text-2xl">
              Pantau Jadwal Truk Angkut Sampah Kota Medan
            </h1>
            <p className="mt-0.5 text-sm text-tintaRedup">
              Informasi rute armada kebersihan tingkat kecamatan dan pelaporan tumpukan sampah warga
            </p>
          </div>

          <nav aria-label="Navigasi halaman utama">
            <ul className="flex flex-wrap gap-2">
              <li>
                <a
                  href="#jadwal-truk"
                  className="inline-flex min-h-[44px] items-center rounded border border-garis bg-papan px-3.5 py-2 text-sm font-semibold text-tinta hover:bg-[#E2E8F0]"
                >
                  Jadwal Armada
                </a>
              </li>
              <li>
                <a
                  href="#form-lapor"
                  className="inline-flex min-h-[44px] items-center rounded border border-garis bg-papan px-3.5 py-2 text-sm font-semibold text-tinta hover:bg-[#E2E8F0]"
                >
                  Lapor Tumpukan
                </a>
              </li>
              <li>
                <a
                  href="#daftar-laporan"
                  className="inline-flex min-h-[44px] items-center rounded border border-garis bg-papan px-3.5 py-2 text-sm font-semibold text-tinta hover:bg-[#E2E8F0]"
                >
                  Laporan Masuk ({daftarLaporan.length})
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6"
      >
        {jumlahTerlambat > 0 ? (
          <div
            role="status"
            className="mb-6 rounded border-l-4 border-aksenTeks bg-aksenLatar p-4 text-sm text-aksenTeks"
          >
            <strong>Pemberitahuan operasional hari ini:</strong> Terdapat{" "}
            {jumlahTerlambat} sektor armada yang mengalami keterlambatan jadwal bongkar muat. Periksa kolom Status Lapangan untuk rincian waktu tunggu.
          </div>
        ) : null}

        <section id="jadwal-truk" aria-labelledby="judul-seksi-jadwal">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="judul-seksi-jadwal" className="text-lg font-bold text-tinta">
              Daftar Rute dan Jam Keberangkatan Armada
            </h2>
            <p className="text-sm text-tintaRedup">
              Menampilkan {ruteTersaring.length} dari {daftarJadwalLengkap.length} rute terjadwal
            </p>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-3 rounded border border-[#CBD5E1] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="cari-rute"
                className="mb-1 block text-sm font-semibold text-tinta"
              >
                Cari Kelurahan atau Titik TPS
              </label>
              <input
                id="cari-rute"
                type="search"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Contoh: Tanjung Rejo atau MDN-02"
                className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
              />
            </div>

            <div>
              <label
                htmlFor="saring-hari"
                className="mb-1 block text-sm font-semibold text-tinta"
              >
                Hari Pengangkutan
              </label>
              <select
                id="saring-hari"
                value={filterHari}
                onChange={(e) => setFilterHari(e.target.value)}
                className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
              >
                <option value="">Semua Hari Operasi</option>
                {PILIHAN_HARI.map((hari) => (
                  <option key={hari} value={hari}>
                    {hari}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="saring-status"
                className="mb-1 block text-sm font-semibold text-tinta"
              >
                Status Armada
              </label>
              <select
                id="saring-status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="min-h-[44px] w-full rounded border border-garis bg-white px-3 py-2 text-sm text-tinta"
              >
                <option value="">Semua Status</option>
                {PILIHAN_STATUS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={resetSemuaFilter}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded border border-garis bg-papan px-4 py-2 text-sm font-semibold text-tinta hover:bg-[#E2E8F0]"
              >
                Atur Ulang Saringan
              </button>
            </div>
          </div>

          <TabelJadwalTruk
            daftarRute={ruteTersaring}
            sedangMemuat={false}
            pesanGalat={null}
            onResetFilter={resetSemuaFilter}
            onMuatUlang={ambilLaporanWarga}
          />
        </section>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section
            id="form-lapor"
            aria-label="Formulir pelaporan tumpukan sampah"
            className="lg:col-span-5"
          >
            <FormLaporTumpukan
              pilihanWilayah={daftarJadwalLengkap}
              onLaporanTerkirim={tambahLaporanKeDaftar}
            />
          </section>

          <section
            id="daftar-laporan"
            aria-labelledby="judul-laporan-masuk"
            className="rounded border border-[#CBD5E1] bg-white p-5 lg:col-span-7"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="judul-laporan-masuk" className="text-lg font-bold text-tinta">
                  Daftar Laporan Tumpukan Warga
                </h2>
                <p className="text-sm text-tintaRedup">
                  Rekaman laporan lapangan yang masuk ke koordinator armada kecamatan
                </p>
              </div>
              <button
                type="button"
                onClick={ambilLaporanWarga}
                className="inline-flex min-h-[44px] items-center justify-center rounded border border-garis bg-papan px-3.5 py-2 text-sm font-semibold text-tinta hover:bg-[#E2E8F0]"
              >
                Segarkan Data
              </button>
            </div>

            <div className="mt-4">
              {memuatLaporan ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded border border-garis bg-papan p-4 text-sm text-tinta"
                >
                  <strong>Memuat daftar laporan warga...</strong> Mengambil data terbaru dari layanan /api/laporan.
                </div>
              ) : galatLaporan ? (
                <div
                  role="alert"
                  className="rounded border-2 border-[#991B1B] bg-[#FEE2E2] p-4 text-sm text-[#991B1B]"
                >
                  <p className="font-bold">Gagal memuat laporan warga</p>
                  <p className="mt-1">{galatLaporan}</p>
                  <button
                    type="button"
                    onClick={ambilLaporanWarga}
                    className="mt-3 inline-flex min-h-[44px] items-center rounded border border-[#991B1B] bg-white px-3.5 py-2 text-xs font-semibold text-[#991B1B]"
                  >
                    Coba Ambil Ulang
                  </button>
                </div>
              ) : daftarLaporan.length === 0 ? (
                <div
                  role="status"
                  className="rounded border border-garis bg-papan p-4 text-sm text-tinta"
                >
                  <p className="font-semibold">Belum ada laporan tumpukan sampah hari ini.</p>
                  <p className="mt-1 text-tintaRedup">
                    Jika menemukan kontainer penuh atau tumpukan di pinggir jalan, isi formulir Lapor Tumpukan di samping.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2E8F0]">
                  {daftarLaporan.map((item) => {
                    const infoSektor = terjemahkanKodeWilayah(item.kodeWilayah);
                    return (
                      <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded border border-garis bg-papan px-2 py-0.5 font-mono text-xs font-semibold text-tinta">
                              {item.id}
                            </span>
                            <span className="text-sm font-bold text-tinta">
                              {infoSektor.namaKecamatan} ({item.kodeWilayah})
                            </span>
                          </div>
                          <span className="rounded border border-aksenTeks bg-aksenLatar px-2.5 py-0.5 text-xs font-semibold text-aksenTeks">
                            {item.statusTindakLanjut}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-tinta">
                          Lokasi: {item.lokasiPatokan}
                        </p>
                        <p className="mt-0.5 text-xs text-tintaRedup">
                          Pelapor: {item.namaPelapor} | Volume: {item.perkiraanVolume} | Waktu: {item.waktuLapor}
                        </p>
                        {item.catatanTambahan ? (
                          <p className="mt-1 text-sm text-tintaRedup">
                            Keterangan: {item.catatanTambahan}
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-10 border-t border-[#CBD5E1] bg-white px-4 py-4 text-sm text-tintaRedup sm:px-6">
        <div className="mx-auto max-w-6xl">
          Papan Pantau Pengangkutan Sampah Kecamatan. Kode sektor wilayah menggunakan format MDN diikuti nomor kecamatan dan huruf zona layanan.
        </div>
      </footer>
    </div>
  );
}
