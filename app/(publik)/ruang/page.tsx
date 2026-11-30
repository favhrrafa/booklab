// Halaman /ruang – Daftar Ruang Aktif
// Server Component: fetch data sekali, filter kategori dilakukan di client
// tanpa navigasi ulang sehingga perpindahan kategori menjadi instan.

import { getRuangAktif } from "@/lib/db";
import DaftarRuangClient from "./DaftarRuangClient";

export default async function DaftarRuangPage() {
  const ruang = await getRuangAktif();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Daftar Ruang
        </h1>
        <p className="text-sm text-slate-500">
          Ruang yang tersedia untuk dipinjam. Klik ruang untuk melihat jadwal
          dan mengajukan peminjaman.
        </p>
      </div>

      <DaftarRuangClient ruang={ruang} />
    </div>
  );
}
