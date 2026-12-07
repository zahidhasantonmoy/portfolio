export default function Loading() {
  return (
    <div
      className="min-h-screen bg-[var(--bg-base)] flex items-center justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-11 h-11 rounded-2xl border-2 border-[#90E0EF] border-t-[#0077B6] dark:border-t-[#00B4D8] animate-spin" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Loading workspace...
        </p>
      </div>
    </div>
  );
}
