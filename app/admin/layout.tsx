// Layout admin – lapisan 2 RBAC, verifikasi cookie sesi sebelum render
// instant = false: halaman ini tidak di-prerender (bergantung pada cookies)

import { requireAdminOrRedirect } from "@/lib/session";
import { logoutAdmin } from "@/app/(publik)/login/actions";
import NavbarAdmin from "./NavbarAdmin";

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminOrRedirect();

  return (
    <div className="min-h-screen bg-slate-50">
      <NavbarAdmin logoutAction={logoutAdmin} />
      <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
