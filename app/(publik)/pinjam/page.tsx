import { getRuangAktif } from "@/lib/db";
import FormPinjam from "./FormPinjam";
import { kartu } from "@/lib/ui";
import { Suspense } from "react";
import Loading from "./loading";
import {
  CalendarDays, Clock, Users, ShieldCheck,
  Search, Info, CheckCircle2,
} from "lucide-react";

export default async function PinjamPage() {
  const ruangList = await getRuangAktif();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* Judul halaman */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Ajukan Peminjaman
        </h1>
        <p className="text-sm text-slate-500">
          Isi formulir di bawah. Setelah berhasil, simpan Nomor ID pengajuan untuk memantau status persetujuan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

        {/* Kolom kiri — Formulir (lebih lebar) */}
        <div className="lg:col-span-3">
          <div className={`${kartu} p-6 sm:p-8`}>
            <Suspense fallback={<Loading />}>
              <FormPinjam ruangList={ruangList} />
            </Suspense>
          </div>
        </div>

        {/* Kolom kanan — Info & Panduan */}
        <div className="lg:col-span-2 space-y-5">

          {/* Panduan pengisian */}
          <div className={`${kartu} p-5`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0">
                <Info size={14} className="text-teal-600" aria-hidden />
              </div>
              <h2 className="text-sm font-semibold text-slate-800">Panduan Pengisian</h2>
            </div>
            <ul className="space-y-3">
              {[
                {
                  icon: CalendarDays,
                  teks: "Pilih tanggal Senin–Jumat, maksimal 60 hari ke depan.",
                },
                {
                  icon: Clock,
                  teks: "Jam operasional 07:00–17:00. Durasi peminjaman maksimal 3 jam.",
                },
                {
                  icon: Users,
                  teks: "Jumlah orang tidak boleh melebihi kapasitas ruang yang dipilih.",
                },
                {
                  icon: ShieldCheck,
                  teks: "Nama peminjam digunakan untuk verifikasi saat cek status — catat dengan benar.",
                },
                {
                  icon: Search,
                  teks: "Setelah berhasil, Anda mendapat Nomor ID. Gunakan untuk cek status di halaman /cek.",
                },
              ].map(({ icon: Icon, teks }, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={11} className="text-slate-500" aria-hidden />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{teks}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Ketentuan aturan bisnis */}
          <div className={`${kartu} p-5`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={14} className="text-emerald-600" aria-hidden />
              </div>
              <h2 className="text-sm font-semibold text-slate-800">Syarat Pengajuan</h2>
            </div>
            <div className="space-y-2.5">
              {[
                "Ruang yang dipilih harus berstatus aktif.",
                "Jadwal tidak bertumpuk dengan peminjaman yang sudah disetujui.",
                "Pengajuan dengan jadwal bertumpuk boleh masuk antrean menunggu.",
                "Admin akan meninjau dan memutuskan persetujuan.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                  <p className="text-xs text-slate-600 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ruang tersedia */}
          <div className={`${kartu} p-5`}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-800">Ruang Tersedia</h2>
              <span className="text-xs text-slate-400">{ruangList.length} ruang aktif</span>
            </div>
            <div className="space-y-2">
              {ruangList.slice(0, 5).map((r) => (
                <div key={r.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{r.nama}</p>
                    <p className="text-xs text-slate-400 truncate">{r.lokasi}</p>
                  </div>
                  <span className="text-xs text-slate-500 flex-shrink-0 ml-3">
                    maks. {r.kapasitas}
                  </span>
                </div>
              ))}
              {ruangList.length > 5 && (
                <p className="text-xs text-slate-400 pt-1">
                  +{ruangList.length - 5} ruang lainnya tersedia di formulir.
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
