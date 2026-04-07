"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-6">
      <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <div className="text-center">
        <h2 className="text-lg font-bold text-stone-900">
          Something went wrong
        </h2>
        <p className="text-stone-500 text-sm mt-1 max-w-sm">
          {error.message}
        </p>
      </div>
      <button
        onClick={reset}
        className="bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors"
      >
        Try again
      </button>
    </main>
  );
}