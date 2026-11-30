// Halaman /pinjam – prerendered statis.
// searchParams (ruang_id) dibaca di client oleh FormPinjam via useSearchParams,
// sehingga page ini tidak perlu searchParams dan bisa di-cache sepenuhnya.

import { getRuangAktif } from "@/lib/db";
import FormPinjam from "./FormPinjam";
import { kartu } from "@/lib/ui";
import { Suspense } from "react";
import Loading from "./loading";

export default async function PinjamPage() {
  const ruangList = await getRuangAktif();

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
          Ajukan Peminjaman
        </h1>
        <p className="text-sm text-slate-500">
          Isi formulir di bawah. Setelah berhasil, simpan Nomor ID pengajuan
          untuk memantau status persetujuan.
        </p>
      </div>

      <div className={`${kartu} p-6 sm:p-8`}>
        {/* Suspense wajib karena FormPinjam menggunakan useSearchParams */}
        <Suspense fallback={<Loading />}>
          <FormPinjam ruangList={ruangList} />
        </Suspense>
      </div>
    </div>
  );
}
