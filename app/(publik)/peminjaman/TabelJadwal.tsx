"use client";

// Filter jadwal mendatang dilakukan di client agar page.tsx tidak menggunakan
// new Date() saat prerender (dilarang Next.js 16 pada Server Component).

import { CalendarDays, DoorOpen, Clock } from "lucide-react";
import { kartu } from "@/lib/ui";

interface JadwalItem {
  id: number;
  ruang_id: number;
  tanggal: string;
  mulai: string;
  selesai: string;
  nama_ruang: string;
}

function formatTanggal(tgl: string): string {
  const d = new Date(tgl + "T00:00:00");
  return d.toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function TabelJadwal({ jadwal }: { jadwal: JadwalItem[] }) {
  const hariIni = new Date().toISOString().slice(0, 10);
  const jadwalMendatang = jadwal.filter((j) => j.tanggal >= hariIni);

  if (jadwalMendatang.length === 0) {
    return (
      <div className={`${kartu} py-20 text-center`}>
        <CalendarDays size={40} className="mx-auto mb-3 text-slate-300" aria-hidden />
        <p className="text-slate-400">Belum ada jadwal peminjaman yang disetujui.</p>
      </div>
    );
  }

  return (
    <div className={`${kartu} overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              <th className="px-5 py-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays size={11} aria-hidden />
                  Tanggal
                </span>
              </th>
              <th className="px-5 py-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide">
                <span className="inline-flex items-center gap-1">
                  <DoorOpen size={11} aria-hidden />
                  Ruang
                </span>
              </th>
              <th className="px-5 py-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide">
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} aria-hidden />
                  Mulai
                </span>
              </th>
              <th className="px-5 py-3 text-left text-xs text-slate-400 font-medium uppercase tracking-wide">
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
                <td className="px-5 py-3.5 text-slate-600">{formatTanggal(j.tanggal)}</td>
                <td className="px-5 py-3.5 font-medium text-slate-800">{j.nama_ruang}</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">{j.mulai}</td>
                <td className="px-5 py-3.5 font-mono text-slate-600">{j.selesai}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
