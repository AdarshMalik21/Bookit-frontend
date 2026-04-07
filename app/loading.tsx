export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-stone-200 border-t-emerald-600 rounded-full animate-spin" />
        <p className="text-stone-400 text-sm">Loading...</p>
      </div>
    </main>
  );
}