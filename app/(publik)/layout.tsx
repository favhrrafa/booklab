import Navbar from "@/components/Navbar";
import TahunSekarang from "@/components/TahunSekarang";

export default function PublikLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="mt-auto border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-400">
        BookLab &copy; <TahunSekarang /> &mdash; Sistem Peminjaman
        Ruang &amp; Laboratorium
      </footer>
    </>
  );
}
