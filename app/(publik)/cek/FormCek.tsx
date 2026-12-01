"use client";

import { useActionState } from "react";
import { cekStatusPeminjaman } from "./actions";
import type { CekState } from "@/lib/types";
import BadgeStatus from "@/components/BadgeStatus";
import {
  Hash, User, TriangleAlert, Clock,
  CheckCircle2, XCircle, Search,
  Building2, CalendarDays, Timer, Users, FileText, Receipt,
  History,
} from "lucide-react";
import { labelField, petunjukField, alert, tombol } from "@/lib/ui";

const INITIAL: CekState = {
  submitted: false,
  found: false,
  values: { id: "", peminjam: "" },
};

function formatTanggal(tanggal: string): string {
  const [tahun, bulan, hari] = tanggal.split("-");
  const namaBulan = [
    "", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];
  return `${hari} ${namaBulan[parseInt(bulan)]} ${tahun}`;
}

function formatWaktu(waktu: string): string {
  return waktu.slice(0, 5);
}

function formatDibuat(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("id-ID", {
    day: "2-digit", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function FormCek() {
  const [state, formAction, isPending] = useActionState(cekStatusPeminjaman, INITIAL);

  const values = state?.values ?? INITIAL.values;

  // Hitung di client — new Date() tidak aman di Server Component
  const sudahTerlaksana =
    state?.found &&
    state.status === "disetujui" &&
    !!state.struk &&
    state.struk.tanggal < new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-5">
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="id" className={labelField}>
            <span className="inline-flex items-center gap-1.5">
              <Hash size={13} className="text-slate-400" aria-hidden />
              Nomor ID Pengajuan <span className="text-red-500">*</span>
            </span>
          </label>
          <input
            type="number"
            id="id"
            name="id"
            min="1"
            defaultValue={values.id}
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 transition-colors"
            placeholder="Contoh: 5"
          />
        </div>

        <div>
          <label htmlFor="peminjam" className={labelField}>
            <span className="inline-flex items-center gap-1.5">
              <User size={13} className="text-slate-400" aria-hidden />
              Nama Peminjam <span className="text-red-500">*</span>
            </span>
          </label>
          <input
            type="text"
            id="peminjam"
            name="peminjam"
            defaultValue={values.peminjam}
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 transition-colors"
            placeholder="Nama persis seperti saat pengajuan"
          />
          <p className={petunjukField}>
            Harus sama persis dengan nama saat pengajuan (case-sensitive).
          </p>
        </div>

        <button type="submit" disabled={isPending} className={tombol.utama + " w-full"}>
          <Search size={15} aria-hidden />
          {isPending ? "Mencari…" : "Cek Status"}
        </button>
      </form>

      {state?.submitted && (
        <div>
          {state.error && (
            <div className={alert.error}>
              <TriangleAlert size={15} className="flex-shrink-0 mt-0.5" aria-hidden />
              <span>{state.error}</span>
            </div>
          )}

          {state.found && state.status && state.struk && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_8px_rgba(15,23,42,0.08)] overflow-hidden">

              {/* Header struk */}
              <div
                className={`px-5 py-4 text-white bg-gradient-to-r ${
                  sudahTerlaksana
                    ? "from-slate-500 to-slate-600"
                    : "from-teal-600 to-teal-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Receipt size={18} aria-hidden />
                    <div>
                      <p className={`text-xs font-medium uppercase tracking-wider ${sudahTerlaksana ? "text-slate-200" : "text-teal-100"}`}>
                        Bukti Pengajuan
                      </p>
                      <p className="text-lg font-bold leading-tight">
                        #{state.struk.id.toString().padStart(5, "0")}
                      </p>
                    </div>
                  </div>
                  {/* Badge: tampilkan "Terlaksana" jika sudah lewat, selainnya badge status normal */}
                  {sudahTerlaksana ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 ring-1 ring-slate-300">
                      <History size={11} strokeWidth={2.5} aria-hidden />
                      Sudah Terlaksana
                    </span>
                  ) : (
                    <BadgeStatus status={state.status} />
                  )}
                </div>
              </div>

              {/* Baris informasi */}
              <div className="divide-y divide-slate-100">

                {/* Peminjam */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <User size={15} className="text-teal-500 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Nama Peminjam
                    </p>
                    <p className="text-sm font-semibold text-slate-800">{state.struk.peminjam}</p>
                  </div>
                </div>

                {/* Keperluan */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <FileText size={15} className="text-teal-500 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Keperluan
                    </p>
                    <p className="text-sm text-slate-700">{state.struk.keperluan}</p>
                  </div>
                </div>

                {/* Ruang */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <Building2 size={15} className="text-teal-500 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Ruang
                    </p>
                    <p className="text-sm font-semibold text-slate-800">{state.struk.nama_ruang}</p>
                  </div>
                </div>

                {/* Tanggal */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <CalendarDays size={15} className="text-teal-500 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Tanggal
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {formatTanggal(state.struk.tanggal)}
                    </p>
                  </div>
                </div>

                {/* Waktu */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <Timer size={15} className="text-teal-500 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Waktu
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {formatWaktu(state.struk.mulai)} – {formatWaktu(state.struk.selesai)} WIB
                    </p>
                  </div>
                </div>

                {/* Jumlah orang */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <Users size={15} className="text-teal-500 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Jumlah Orang
                    </p>
                    <p className="text-sm text-slate-700">
                      {state.struk.jumlah_orang} orang
                    </p>
                  </div>
                </div>

                {/* Waktu pengajuan */}
                <div className="flex items-start gap-3 px-5 py-3.5">
                  <Clock size={15} className="text-slate-400 mt-0.5 flex-shrink-0" aria-hidden />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">
                      Diajukan Pada
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatDibuat(state.struk.dibuat)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer status */}
              <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/60">
                {/* Sudah terlaksana — prioritas tertinggi, tampil di atas kondisi lain */}
                {sudahTerlaksana && (
                  <div className="flex items-start gap-2.5 text-slate-600">
                    <History size={15} className="flex-shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <p className="text-sm font-semibold mb-0.5">Kegiatan sudah terlaksana</p>
                      <p className="text-xs text-slate-500">
                        Peminjaman ini telah disetujui dan tanggal pelaksanaannya sudah berlalu.
                      </p>
                    </div>
                  </div>
                )}

                {!sudahTerlaksana && state.status === "menunggu" && (
                  <div className="flex items-start gap-2.5 text-amber-700">
                    <Clock size={15} className="flex-shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <p className="text-sm font-semibold mb-0.5">Sedang menunggu persetujuan</p>
                      <p className="text-xs text-amber-600/80">
                        Admin akan meninjau pengajuan Anda. Silakan cek kembali beberapa saat lagi.
                      </p>
                    </div>
                  </div>
                )}

                {!sudahTerlaksana && state.status === "disetujui" && (
                  <div className="flex items-start gap-2.5 text-emerald-700">
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <p className="text-sm font-semibold mb-0.5">Pengajuan disetujui</p>
                      <p className="text-xs text-emerald-600/80">
                        Silakan gunakan ruang sesuai jadwal yang telah Anda ajukan.
                      </p>
                    </div>
                  </div>
                )}

                {state.status === "ditolak" && (
                  <div className="flex items-start gap-2.5 text-red-700">
                    <XCircle size={15} className="flex-shrink-0 mt-0.5" aria-hidden />
                    <div className="flex-1">
                      <p className="text-sm font-semibold mb-1.5">Pengajuan ditolak</p>
                      {state.alasan_tolak && (
                        <div className="bg-red-50 rounded-xl px-3.5 py-3 border border-red-200">
                          <p className="text-xs text-red-500 uppercase tracking-wide font-medium mb-1">
                            Alasan Penolakan
                          </p>
                          <p className="text-sm text-red-700">{state.alasan_tolak}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
