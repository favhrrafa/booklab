import FormCek from "./FormCek";
import Link from "next/link";
import { kartu } from "@/lib/ui";
import {
  Hash, ShieldCheck, Info,
  Clock, BadgeCheck, XCircle, History,
  ClipboardList,
} from "lucide-react";

export default function CekPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* Judul halaman */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Cek Status Pengajuan
        </h1>
        <p className="text-sm text-slate-500">
          Masukkan Nomor ID dan nama peminjam untuk melihat status dan detail permohonan Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

        {/* Kolom kiri — Form + link */}
        <div className="lg:col-span-3 space-y-4">
          <div className={`${kartu} p-6 sm:p-8`}>
            <FormCek />
          </div>

          <p className="text-xs text-slate-400 text-center">
            Belum punya nomor ID?{" "}
            <Link href="/pinjam" className="text-teal-600 hover:underline font-medium">
              Ajukan peminjaman di sini
            </Link>
            .
          </p>
        </div>

        {/* Kolom kanan — Info */}
        <div className="lg:col-span-2 space-y-5">

          {/* Cara menggunakan */}
          <div className={`${kartu} p-5`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0">
                <Info size={14} className="text-teal-600" aria-hidden />
              </div>
              <h2 className="text-sm font-semibold text-slate-800">Cara Menggunakan</h2>
            </div>
            <ol className="space-y-3">
              {[
                {
                  icon: Hash,
                  teks: "Masukkan Nomor ID yang diberikan saat pengajuan berhasil.",
                },
                {
                  icon: ShieldCheck,
                  teks: "Masukkan nama peminjam persis seperti yang diisi di formulir (case-sensitive).",
                },
                {
                  icon: ClipboardList,
                  teks: "Klik \"Cek Status\" — struk detail pengajuan Anda akan muncul.",
                },
              ].map(({ icon: Icon, teks }, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[10px] font-bold text-white">{i + 1}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{teks}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Arti status */}
          <div className={`${kartu} p-5`}>
            <h2 className="text-sm font-semibold text-slate-800 mb-4">Arti Status Pengajuan</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 ring-1 ring-amber-200 flex-shrink-0 mt-0.5">
                  <Clock size={10} strokeWidth={2.5} aria-hidden />
                  Menunggu
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pengajuan diterima sistem dan menunggu tinjauan admin.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 flex-shrink-0 mt-0.5">
                  <BadgeCheck size={10} strokeWidth={2.5} aria-hidden />
                  Disetujui
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pengajuan disetujui. Ruang dapat digunakan sesuai jadwal.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 ring-1 ring-red-200 flex-shrink-0 mt-0.5">
                  <XCircle size={10} strokeWidth={2.5} aria-hidden />
                  Ditolak
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pengajuan ditolak admin. Alasan penolakan akan tercantum di struk.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 ring-1 ring-slate-300 flex-shrink-0 mt-0.5">
                  <History size={10} strokeWidth={2.5} aria-hidden />
                  Sudah Terlaksana
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Peminjaman disetujui dan tanggal pelaksanaannya sudah berlalu.
                </p>
              </div>
            </div>
          </div>

          {/* Privasi */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={15} className="text-slate-400 flex-shrink-0 mt-0.5" aria-hidden />
              <p className="text-xs text-slate-500 leading-relaxed">
                Data pengajuan hanya dapat diakses menggunakan kombinasi Nomor ID dan nama yang tepat. Informasi Anda tidak ditampilkan secara publik.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
