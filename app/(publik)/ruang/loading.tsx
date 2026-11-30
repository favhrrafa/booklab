// Skeleton halaman /ruang — daftar ruang + filter chip
export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-pulse">
      <div className="mb-8 space-y-2">
        <div className="h-7 w-32 bg-slate-200 rounded-lg" />
        <div className="h-4 w-72 bg-slate-100 rounded-lg" />
      </div>
      {/* Filter chips */}
      <div className="flex gap-2 mb-7">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-8 w-24 bg-slate-200 rounded-full" />
        ))}
      </div>
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-slate-200/70 p-5 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div className="h-5 w-32 bg-slate-200 rounded-md" />
              <div className="h-5 w-14 bg-slate-100 rounded-full" />
            </div>
            <div className="h-3 w-40 bg-slate-100 rounded" />
            <div className="h-3 w-28 bg-slate-100 rounded" />
            <div className="h-3 w-20 bg-teal-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
