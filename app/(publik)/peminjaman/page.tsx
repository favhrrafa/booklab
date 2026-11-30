// Halaman /peminjaman – Jadwal Publik Semua Ruang (hanya yang disetujui)
// Server Component. Filter tanggal dilakukan di TabelJadwal (client)
// agar page ini bisa di-prerender secara statis.

import { getPeminjamanDisetujuiDenganRuang } from "@/lib/db";
import TabelJadwal from "./TabelJadwal";

export default async function JadwalPublikPage() {
  const jadwal = await getPeminjamanDisetujuiDenganRuang();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Jadwal Peminjaman
        </h1>
        <p className="text-sm text-slate-500">
          Jadwal yang sudah{" "}
          <span className="font-medium text-emerald-600">disetujui</span>{" "}
          admin. Nama peminjam tidak ditampilkan untuk menjaga privasi.
        </p>
      </div>

      <TabelJadwal jadwal={jadwal} />
    </div>
  );
}
