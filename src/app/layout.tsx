import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pantau Angkut Sampah Kecamatan | Jadwal Armada & Laporan Warga",
  description:
    "Papan informasi jadwal keberangkatan truk pengangkut sampah per kelurahan dan pelaporan titik tumpukan sampah warga.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-papan text-tinta antialiased">
        {children}
      </body>
    </html>
  );
}
