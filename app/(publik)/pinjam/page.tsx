import { getRuangAktif } from "@/lib/db";
import FormPinjam from "./FormPinjam";
import { kartu } from "@/lib/ui";
import { Suspense } from "react";
import Loading from "./loading";
import Link from "next/link";
import {
  CalendarDays, Clock, Users, ShieldCheck,
  ArrowRight, Search,
} from "lucide-react";

export default async function PinjamPage() {
  const ruangList = await getRuangAktif();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Ajukan Peminjaman
        </h1>
        <p className="text-sm text-slate-500">
          Setelah berhasil, catat Nomor ID untuk mengecek status persetujuan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

        {/* Formulir */}
        <div className="lg:col-span-3">
          <div className={`${kartu} p-6 sm:p-8`}>
            <Suspense fallback={<Loading />}>
              <FormPinjam ruangList={ruangList} />
            </Suspense>
          </div>
        </div>

        {/* Panel kanan */}
        <div className="lg:col-span-2 space-y-5">

          {/* Ketentuan waktu & hari */}
          <div className={`${kartu} p-5`}>
            <h2 className="text-sm font-semibold text-slate-800 mb-3">Ketentuan</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CalendarDays size={14} className="text-teal-500 flex-shrink-0 mt-0.5" aria-hidden />
                <p className="text-xs text-slate-600">Senin–Jumat, maks. 60 hari ke depan.</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={14} className="text-teal-500 flex-shrink-0 mt-0.5" aria-hidden />
                <p className="text-xs text-slate-600">Jam 07:00–17:00, durasi maks. 3 jam.</p>
              </div>
              <div className="flex items-start gap-3">
                <Users size={14} className="text-teal-500 flex-shrink-0 mt-0.5" aria-hidden />
                <p className="text-xs text-slate-600">Jumlah peserta tidak boleh melebihi kapasitas ruang.</p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={14} className="text-teal-500 flex-shrink-0 mt-0.5" aria-hidden />
                <p className="text-xs text-slate-600">Nama peminjam dipakai untuk verifikasi di halaman cek status — pastikan diisi dengan benar.</p>
              </div>
            </div>
          </div>

          {/* Alur singkat */}
          <div className={`${kartu} p-5`}>
            <h2 className="text-sm font-semibold text-slate-800 mb-3">Alur Pengajuan</h2>
            <div className="space-y-0">
              {[
                { label: "Isi & kirim formulir" },
                { label: "Dapat Nomor ID pengajuan" },
                { label: "Admin meninjau permohonan" },
                { label: "Cek status di halaman /cek" },
              ].map((step, i, arr) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-[9px] font-bold text-white">{i + 1}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="w-px h-5 bg-slate-200 my-0.5" />
                    )}
                  </div>
                  <p className={`text-xs leading-relaxed ${i < arr.length - 1 ? "pb-2" : ""} ${i === arr.length - 1 ? "text-slate-500" : "text-slate-700"} mt-0.5`}>
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Link lihat jadwal */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-teal-800 mb-0.5">Lihat jadwal yang sudah disetujui</p>
                <p className="text-xs text-teal-600">Periksa ketersediaan sebelum mengajukan.</p>
              </div>
              <Link
                href="/peminjaman"
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 flex-shrink-0 mt-0.5"
              >
                Lihat <ArrowRight size={12} aria-hidden />
              </Link>
            </div>
          </div>

          {/* Link cek status */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-0.5">Sudah punya Nomor ID?</p>
                <p className="text-xs text-slate-500">Pantau status persetujuan pengajuan Anda.</p>
              </div>
              <Link
                href="/cek"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 flex-shrink-0 mt-0.5"
              >
                <Search size={12} aria-hidden /> Cek
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
