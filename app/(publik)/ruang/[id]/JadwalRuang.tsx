"use client";



import { CalendarDays, Clock } from "lucide-react";
import { kartu } from "@/lib/ui";

interface JadwalItem {
  id: number;
  tanggal: string;
  mulai: string;
  selesai: string;
}

function formatTanggal(tgl: string): string {
  return new Date(tgl + "T00:00:00").toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function JadwalRuang({ jadwal }: { jadwal: JadwalItem[] }) {
  const hariIni = new Date().toISOString().slice(0, 10);
  const jadwalMendatang = jadwal.filter((j) => j.tanggal >= hariIni);

  return (
    <div className={`${kartu} p-6`}>
      <div className="flex items-center gap-2 mb-1">
        <CalendarDays size={16} className="text-teal-600" aria-hidden />
        <h2 className="text-base font-semibold text-slate-800">
          Jadwal Peminjaman Disetujui
        </h2>
      </div>
      <p className="text-xs text-slate-400 mb-5">
        Nama peminjam tidak ditampilkan untuk menjaga privasi.
      </p>

      {jadwalMendatang.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <CalendarDays size={36} className="mx-auto mb-3 opacity-30" aria-hidden />
          <p className="text-sm">Belum ada jadwal yang disetujui untuk ruang ini.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide pr-4">
                  Tanggal
                </th>
                <th className="pb-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide pr-4">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} aria-hidden />
                    Mulai
                  </span>
                </th>
                <th className="pb-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} aria-hidden />
                    Selesai
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {jadwalMendatang.map((j) => (
                <tr key={j.id} className="hover:bg-teal-50/40 transition-colors">
                  <td className="py-3 pr-4 text-slate-700">{formatTanggal(j.tanggal)}</td>
                  <td className="py-3 pr-4 font-mono text-slate-700">{j.mulai}</td>
                  <td className="py-3 font-mono text-slate-700">{j.selesai}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
