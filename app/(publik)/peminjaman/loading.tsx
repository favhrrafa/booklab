// Skeleton halaman /peminjaman — jadwal publik
export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-pulse">
      <div className="mb-8 space-y-2">
        <div className="h-7 w-48 bg-slate-200 rounded-lg" />
        <div className="h-4 w-80 bg-slate-100 rounded-lg" />
      </div>
      <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
        {/* Header tabel */}
        <div className="flex gap-4 px-5 py-3 bg-slate-50 border-b border-slate-100">
          {["w-28", "w-36", "w-16", "w-16"].map((w, i) => (
            <div key={i} className={`h-3 ${w} bg-slate-200 rounded`} />
          ))}
        </div>
        {/* Baris */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex gap-4 px-5 py-3.5 border-b border-slate-50"
          >
            <div className="h-4 w-28 bg-slate-100 rounded" />
            <div className="h-4 w-36 bg-slate-100 rounded" />
            <div className="h-4 w-16 bg-slate-100 rounded" />
            <div className="h-4 w-16 bg-slate-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
