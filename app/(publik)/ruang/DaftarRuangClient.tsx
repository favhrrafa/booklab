"use client";

// Komponen client untuk filter kategori ruang secara instan (tanpa navigasi).
// Data ruang di-fetch sekali di server (page.tsx), lalu difilter di browser.

import { useState } from "react";
import Link from "next/link";
import { MapPin, Users, ArrowRight } from "lucide-react";
import { JenisRuang, Ruang } from "@/lib/types";
import BadgeJenis from "@/components/BadgeJenis";
import { kartu, chipFilter } from "@/lib/ui";

const JENIS_VALID: JenisRuang[] = ["lab", "kelas", "aula"];

const labelJenis: Record<JenisRuang, string> = {
  lab: "Laboratorium",
  kelas: "Kelas",
  aula: "Aula",
};

interface Props {
  ruang: Ruang[];
}

export default function DaftarRuangClient({ ruang }: Props) {
  const [aktif, setAktif] = useState<JenisRuang | null>(null);

  const tampil = aktif ? ruang.filter((r) => r.jenis === aktif) : ruang;

  return (
    <>
      {/* Filter Jenis */}
      <div className="flex flex-wrap gap-2 mb-7">
        <button
          onClick={() => setAktif(null)}
          className={chipFilter(aktif === null)}
        >
          Semua
        </button>
        {JENIS_VALID.map((j) => (
          <button
            key={j}
            onClick={() => setAktif(j)}
            className={chipFilter(aktif === j)}
          >
            {labelJenis[j]}
          </button>
        ))}
      </div>

      {/* Hasil */}
      {tampil.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-400 text-base mb-2">Tidak ada ruang</p>
          {aktif && (
            <p className="text-sm text-slate-400">
              untuk jenis{" "}
              <span className="font-medium text-slate-600">
                {labelJenis[aktif]}
              </span>
              .{" "}
              <button
                onClick={() => setAktif(null)}
                className="text-teal-600 hover:underline"
              >
                Lihat semua ruang
              </button>
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tampil.map((r) => (
            <Link
              key={r.id}
              href={`/ruang/${r.id}`}
              className={`group ${kartu} p-5 hover:border-teal-300 hover:shadow-[0_6px_18px_rgba(13,148,136,0.12)] hover:-translate-y-1`}
            >
              <div className="flex items-start justify-between mb-3">
                <h2 className="font-semibold text-slate-800 group-hover:text-teal-700 transition-colors leading-snug">
                  {r.nama}
                </h2>
                <BadgeJenis jenis={r.jenis} />
              </div>
              <div className="space-y-1 mb-4">
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <MapPin size={11} className="text-slate-400 flex-shrink-0" aria-hidden />
                  {r.lokasi}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Users size={11} className="text-slate-400 flex-shrink-0" aria-hidden />
                  Kapasitas {r.kapasitas} orang
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-600 group-hover:underline">
                Lihat detail &amp; jadwal
                <ArrowRight size={11} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
