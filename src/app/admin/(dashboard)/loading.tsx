export default function AdminLoading() {
  return (
    <div className="max-w-5xl space-y-6 animate-pulse" role="status" aria-live="polite">
      <div className="h-9 w-56 rounded-xl bg-[var(--bg-surface-soft)]" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-28 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)]"
          />
        ))}
      </div>
      <div className="h-72 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)]" />
    </div>
  );
}
