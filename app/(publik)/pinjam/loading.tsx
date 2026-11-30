// Skeleton halaman /pinjam — form peminjaman
export default function Loading() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-10 animate-pulse">
      <div className="mb-8 space-y-2">
        <div className="h-7 w-52 bg-slate-200 rounded-lg" />
        <div className="h-4 w-80 bg-slate-100 rounded-lg" />
      </div>
      <div className="bg-white rounded-2xl border border-slate-200/70 p-6 sm:p-8 space-y-5">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="space-y-1.5">
            <div className="h-4 w-28 bg-slate-200 rounded" />
            <div className="h-10 w-full bg-slate-100 rounded-xl" />
          </div>
        ))}
        <div className="h-11 w-full bg-teal-200 rounded-xl mt-2" />
      </div>
    </div>
  );
}
