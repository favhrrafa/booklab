import FormCek from "./FormCek";
import Link from "next/link";
import { kartu } from "@/lib/ui";
import {
  ShieldCheck, Clock, BadgeCheck, XCircle, History, ArrowRight,
} from "lucide-react";

export default function CekPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Cek Status Pengajuan
        </h1>
        <p className="text-sm text-slate-500">
          Gunakan Nomor ID dan nama peminjam yang diisi saat pengajuan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

        {/* Form */}
        <div className="lg:col-span-3 space-y-4">
          <div className={`${kartu} p-6 sm:p-8`}>
            <FormCek />
          </div>
          <p className="text-xs text-slate-400 text-center">
            Belum punya nomor ID?{" "}
            <Link href="/pinjam" className="text-teal-600 hover:underline font-medium">
              Ajukan peminjaman
            </Link>
            .
          </p>
        </div>

        {/* Panel kanan */}
        <div className="lg:col-span-2 space-y-5">

          {/* Legenda status */}
          <div className={`${kartu} p-5`}>
            <h2 className="text-sm font-semibold text-slate-800 mb-3">Status Pengajuan</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 ring-1 ring-amber-200 flex-shrink-0">
                  <Clock size={10} strokeWidth={2.5} aria-hidden />
                  Menunggu
                </span>
                <p className="text-xs text-slate-500">Belum ditinjau admin.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 flex-shrink-0">
                  <BadgeCheck size={10} strokeWidth={2.5} aria-hidden />
                  Disetujui
                </span>
                <p className="text-xs text-slate-500">Ruang dapat digunakan.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 ring-1 ring-red-200 flex-shrink-0">
                  <XCircle size={10} strokeWidth={2.5} aria-hidden />
                  Ditolak
                </span>
                <p className="text-xs text-slate-500">Alasan tercantum di struk.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 ring-1 ring-slate-300 flex-shrink-0">
                  <History size={10} strokeWidth={2.5} aria-hidden />
                  Sudah Terlaksana
                </span>
                <p className="text-xs text-slate-500">Tanggal sudah berlalu.</p>
              </div>
            </div>
          </div>

          {/* Privasi */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={14} className="text-slate-400 flex-shrink-0 mt-0.5" aria-hidden />
              <p className="text-xs text-slate-500 leading-relaxed">
                Data hanya bisa diakses dengan kombinasi ID dan nama yang tepat — tidak tampil secara publik.
              </p>
            </div>
          </div>

          {/* Link jadwal publik */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-teal-800 mb-0.5">Jadwal yang disetujui</p>
                <p className="text-xs text-teal-600">Lihat semua peminjaman aktif di semua ruang.</p>
              </div>
              <Link
                href="/peminjaman"
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 flex-shrink-0 mt-0.5"
              >
                Lihat <ArrowRight size={12} aria-hidden />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
