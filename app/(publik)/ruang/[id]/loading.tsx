// Skeleton halaman /ruang/[id] — detail ruang
export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 animate-pulse">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-4 w-20 bg-slate-200 rounded" />
        <div className="h-3 w-3 bg-slate-200 rounded-full" />
        <div className="h-4 w-28 bg-slate-200 rounded" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Info ruang */}
        <div className="md:col-span-1 bg-white rounded-2xl border border-slate-200/70 p-6 space-y-4">
          <div className="h-5 w-16 bg-slate-200 rounded-full" />
          <div className="h-6 w-36 bg-slate-200 rounded-lg mt-3" />
          <div className="space-y-3 mt-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-3">
                <div className="h-4 w-4 bg-slate-200 rounded" />
                <div className="h-4 w-32 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
          <div className="h-10 w-full bg-teal-200 rounded-xl mt-4" />
        </div>
        {/* Jadwal */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200/70 p-6 space-y-4">
          <div className="h-5 w-48 bg-slate-200 rounded-lg" />
          <div className="space-y-2 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="h-4 w-40 bg-slate-100 rounded" />
                <div className="h-4 w-16 bg-slate-100 rounded" />
                <div className="h-4 w-16 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
