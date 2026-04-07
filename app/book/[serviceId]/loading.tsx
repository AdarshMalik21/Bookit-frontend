export default function Loading() {
  return (
    <main className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-6 py-16">

        <div className="mb-10">
          <div className="w-24 h-4 bg-stone-200 rounded animate-pulse" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">

          <div className="flex flex-col gap-6">
            <div className="w-full h-64 bg-stone-200 rounded-2xl animate-pulse" />
            <div className="flex flex-col gap-3">
              <div className="w-48 h-6 bg-stone-200 rounded animate-pulse" />
              <div className="w-full h-4 bg-stone-100 rounded animate-pulse" />
              <div className="w-3/4 h-4 bg-stone-100 rounded animate-pulse" />
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
            </div>
          </div>

          <div className="bg-white border border-stone-100 rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-stone-200 rounded-full animate-pulse" />
              <div className="h-px flex-1 bg-stone-100" />
              <div className="w-7 h-7 bg-stone-100 rounded-full animate-pulse" />
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
              <div className="w-full h-10 bg-stone-100 rounded animate-pulse" />
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}