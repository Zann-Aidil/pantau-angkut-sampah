import { NextRequest, NextResponse } from "next/server";
import { LAPORAN_AWAL } from "@/data/jadwalAwal";
import { LaporanTumpukan } from "@/types/angkut";

const penyimpananLaporan: LaporanTumpukan[] = [...LAPORAN_AWAL];

const VOLUME_VALID: LaporanTumpukan["perkiraanVolume"][] = [
  "1 sampai 2 karung",
  "Gerobak penuh",
  "Menutup bahu jalan",
];

export async function GET(request: NextRequest) {
  if (request.nextUrl.searchParams.get("simulasi") === "galat") {
    return NextResponse.json(
      { pesan: "Gagal mengambil daftar laporan warga dari layanan kecamatan." },
      { status: 503 }
    );
  }

  return NextResponse.json({
    data: penyimpananLaporan,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const kodeWilayah = String(body.kodeWilayah ?? "").trim().toUpperCase();
    const namaPelapor = String(body.namaPelapor ?? "").trim();
    const lokasiPatokan = String(body.lokasiPatokan ?? "").trim();
    const perkiraanVolume = body.perkiraanVolume as LaporanTumpukan["perkiraanVolume"];
    const catatanTambahan = String(body.catatanTambahan ?? "").trim();

    if (!/^MDN-0[1-5]-[ABC]$/.test(kodeWilayah)) {
      return NextResponse.json(
        { pesan: "Kode wilayah tidak sesuai format sektor pengangkutan (MDN-01-A sampai MDN-05-C)." },
        { status: 422 }
      );
    }

    if (namaPelapor.length < 3 || lokasiPatokan.length < 8) {
      return NextResponse.json(
        { pesan: "Nama pelapor minimal 3 karakter dan patokan lokasi minimal 8 karakter." },
        { status: 422 }
      );
    }

    if (!VOLUME_VALID.includes(perkiraanVolume)) {
      return NextResponse.json(
        { pesan: "Pilih salah satu perkiraan volume tumpukan sampah yang tersedia." },
        { status: 422 }
      );
    }

    const sekarang = new Date();
    const jamMenit = sekarang.toTimeString().slice(0, 5);
    const tanggal = sekarang.toISOString().slice(0, 10);

    const laporanBaru: LaporanTumpukan = {
      id: `LPR-2026-${101 + penyimpananLaporan.length}`,
      kodeWilayah,
      namaPelapor,
      lokasiPatokan,
      perkiraanVolume,
      catatanTambahan,
      waktuLapor: `${tanggal} ${jamMenit} WIB`,
      statusTindakLanjut: "Menunggu Verifikasi",
    };

    penyimpananLaporan.unshift(laporanBaru);

    return NextResponse.json(
      {
        pesan: "Laporan tumpukan sampah berhasil diterima pos pengangkutan kecamatan.",
        data: laporanBaru,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format pengiriman laporan tidak valid. Periksa isian formulir lalu kirim ulang." },
      { status: 400 }
    );
  }
}
