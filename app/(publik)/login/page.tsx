// Halaman /login – Server Component pembungkus form login admin.

import FormLogin from "./FormLogin";
import { Shield } from "lucide-react";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mx-auto mb-4">
            <Image
              src="/img/icon_booklab.png"
              alt="BookLab"
              width={64}
              height={64}
            />
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Masuk sebagai Admin
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Khusus admin sarana-prasarana.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6">
          <FormLogin />
        </div>

        <p className="mt-5 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
          <Shield size={12} aria-hidden />
          Halaman ini dilindungi dan terverifikasi server.
        </p>
      </div>
    </div>
  );
}
