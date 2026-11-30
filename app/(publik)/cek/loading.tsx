// Skeleton halaman /cek — form cek status
export default function Loading() {
  return (
    <div className="max-w-lg mx-auto px-6 py-10 animate-pulse">
      <div className="mb-8 space-y-2">
        <div className="h-7 w-48 bg-slate-200 rounded-lg" />
        <div className="h-4 w-64 bg-slate-100 rounded-lg" />
      </div>
      <div className="bg-white rounded-2xl border border-slate-200/70 p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <div className="h-4 w-36 bg-slate-200 rounded" />
          <div className="h-10 w-full bg-slate-100 rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <div className="h-4 w-28 bg-slate-200 rounded" />
          <div className="h-10 w-full bg-slate-100 rounded-xl" />
          <div className="h-3 w-56 bg-slate-100 rounded" />
        </div>
        <div className="h-11 w-full bg-teal-200 rounded-xl" />
      </div>
    </div>
  );
}
