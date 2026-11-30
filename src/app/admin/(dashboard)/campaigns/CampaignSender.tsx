"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiSend, FiEye, FiCode } from "react-icons/fi";

export default function CampaignSender({
  activeSubscribersCount,
}: {
  activeSubscribersCount: number;
}) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) {
      toast.error("Subject and Body are required.");
      return;
    }

    if (activeSubscribersCount === 0) {
      toast.error("No active subscribers to send to.");
      return;
    }

    const confirmSend = window.confirm(
      `Are you sure you want to send this to ${activeSubscribersCount} subscribers?`
    );
    if (!confirmSend) return;

    setSending(true);
    const loadingToast = toast.loading("Sending campaign...");

    try {
      const res = await fetch("/api/admin/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, body }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send campaign");

      toast.success(`Successfully sent to ${data.sentCount} subscribers!`);
      setSubject("");
      setBody("");
      window.location.reload();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      toast.dismiss(loadingToast);
      setSending(false);
    }
  }

  return (
    <div
      className="rounded-2xl border border-[var(--border-strong)] p-6 sm:p-7 shadow-card"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)] mb-5">
        <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
          Compose Broadcast
        </h2>
        <div
          className="inline-flex items-center p-1 rounded-xl border border-[var(--border)]"
          style={{ background: "var(--bg-base)" }}
        >
          <button
            type="button"
            onClick={() => setPreviewMode(false)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold transition-colors ${
              !previewMode
                ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <FiCode className="w-3 h-3" />
            <span>HTML</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold transition-colors ${
              previewMode
                ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <FiEye className="w-3 h-3" />
            <span>Preview</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSend} className="space-y-4">
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            Subject Line *
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="New engineering article published!"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            Message Body (HTML supported) *
          </label>

          {previewMode ? (
            <div
              className="min-h-[200px] p-5 rounded-xl border border-[var(--border)] prose prose-sm max-w-none text-[var(--text-primary)]"
              style={{ background: "var(--bg-base)" }}
              dangerouslySetInnerHTML={{
                __html: body || "<p><em>Nothing to preview yet...</em></p>",
              }}
            />
          ) : (
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="<p>Hello! Check out my latest architecture write-up...</p>"
              rows={8}
              className="input-field font-mono text-xs resize-y"
              required
            />
          )}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={sending || activeSubscribersCount === 0}
            className="btn-primary px-6 py-2.5 text-xs sm:text-sm disabled:opacity-50"
          >
            <FiSend className="w-4 h-4" aria-hidden="true" />
            <span>
              {sending ? "Dispatching..." : `Send to ${activeSubscribersCount} Subscribers`}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
