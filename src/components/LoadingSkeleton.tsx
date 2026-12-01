export function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading weather data">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E2ECF5] rounded-2xl p-6 sm:p-8">
          <div className="h-5 w-48 bg-slate-200 rounded mb-2" />
          <div className="h-4 w-64 bg-slate-100 rounded mb-8" />
          <div className="flex items-center justify-between mb-8">
            <div className="h-16 w-36 bg-slate-200 rounded-xl" />
            <div className="h-14 w-14 bg-slate-100 rounded-full" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-100">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="space-y-2">
                <div className="h-3 w-16 bg-slate-100 rounded" />
                <div className="h-5 w-20 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E2ECF5] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="h-5 w-44 bg-slate-200 rounded" />
          <div className="space-y-3 pt-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="py-3 border-b border-slate-100 last:border-b-0 space-y-2">
                <div className="h-4 w-32 bg-slate-200 rounded" />
                <div className="h-3 w-full bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E2ECF5] rounded-2xl p-6 sm:p-8">
        <div className="h-5 w-52 bg-slate-200 rounded mb-6" />
        <div className="h-56 w-full bg-slate-100 rounded-xl" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
          <div key={item} className="bg-white border border-[#E2ECF5] rounded-xl p-4 space-y-3">
            <div className="h-4 w-12 bg-slate-200 rounded" />
            <div className="h-8 w-8 bg-slate-100 rounded-full" />
            <div className="h-4 w-16 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
