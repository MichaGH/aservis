"use client";

export function BackButton() {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      className="inline-flex min-h-12 items-center justify-center gap-2 border border-navy-950 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-navy-950 hover:text-white"
    >
      <span aria-hidden="true">←</span>
      Späť
    </button>
  );
}
