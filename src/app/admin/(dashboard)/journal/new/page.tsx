"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import type { LogMood } from "@/types/blog";

const MOODS: { value: LogMood; emoji: string; label: string }[] = [
  { value: "productive", emoji: "🚀", label: "Productive" },
  { value: "learning", emoji: "📚", label: "Learning" },
  { value: "breakthrough", emoji: "💡", label: "Breakthrough" },
  { value: "stuck", emoji: "⚡", label: "Debugging" },
];

export default function NewJournalPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    log_date: today,
    title: `Dev Log — ${new Date().toLocaleDateString("en-BD", { day: "numeric", month: "long", year: "numeric" })}`,
    mood: "productive" as LogMood,
    content_en: "",
    content_bn: "",
    tech_stack: "",
    is_public: true,
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    if (!form.title.trim() || !form.content_en.trim()) {
      toast.error("Title and English content are required.");
      setSaving(false);
      return;
    }

    const tech_stack = form.tech_stack
      ? form.tech_stack.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

    try {
      const res = await fetch("/api/admin/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tech_stack,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save");
      }

      toast.success("Journal entry saved!");
      router.push("/admin");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          New Journal Entry
        </h1>
        <p className="text-[var(--text-secondary)] text-sm mt-1">
          Log today&apos;s engineering notes, experiments, and takeaways.
        </p>
      </div>

      <form onSubmit={handleSave} className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="journal-date" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Date
            </label>
            <input
              id="journal-date"
              type="date"
              value={form.log_date}
              onChange={(e) => setForm({ ...form, log_date: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Mood
            </span>
            <div className="grid grid-cols-4 gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setForm({ ...form, mood: m.value })}
                  title={m.label}
                  className={`py-2 rounded-xl text-base border transition ${
                    form.mood === m.value
                      ? "bg-[var(--accent-soft)] border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]"
                      : "bg-[var(--bg-base)] border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {m.emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="journal-title" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
            Title
          </label>
          <input
            id="journal-title"
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input-field"
            placeholder="What did you work on today?"
          />
        </div>

        <div>
          <label htmlFor="journal-tech" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
            Tech Stack (comma separated)
          </label>
          <input
            id="journal-tech"
            type="text"
            value={form.tech_stack}
            onChange={(e) => setForm({ ...form, tech_stack: e.target.value })}
            className="input-field"
            placeholder="Next.js, TypeScript, PostgreSQL, AI Agents"
          />
        </div>

        <div>
          <label htmlFor="journal-en" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
            Content (English — Markdown)
          </label>
          <textarea
            id="journal-en"
            required
            rows={7}
            value={form.content_en}
            onChange={(e) => setForm({ ...form, content_en: e.target.value })}
            className="input-field font-mono text-sm"
            placeholder="Write what you built, debugged, or learned today..."
          />
        </div>

        <div>
          <label htmlFor="journal-bn" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
            Content (বাংলা — Optional)
          </label>
          <textarea
            id="journal-bn"
            rows={4}
            value={form.content_bn}
            onChange={(e) => setForm({ ...form, content_bn: e.target.value })}
            className="input-field text-sm"
            placeholder="বাংলায় সংক্ষিপ্ত নোট (ঐচ্ছিক)..."
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
          <label className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_public}
              onChange={(e) => setForm({ ...form, is_public: e.target.checked })}
              className="rounded border-[var(--border-strong)]"
            />
            <span>Publicly visible on /journal</span>
          </label>

          <button type="submit" disabled={saving} className="btn-primary text-sm">
            {saving ? "Saving..." : "Save Journal Entry"}
          </button>
        </div>
      </form>
    </div>
  );
}
