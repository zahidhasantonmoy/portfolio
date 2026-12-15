"use client";

import React, { useState } from "react";
import { FaStar, FaCheckCircle } from "react-icons/fa";

const ReviewForm = () => {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: "review@zahidhasantonmoy.vercel.app",
          message: `[PORTFOLIO REVIEW · ${rating}/5 Stars]\n${comment.trim()}`,
        }),
      }).catch(() => {});
      setSubmitted(true);
      setName("");
      setComment("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="review"
      className="py-16 sm:py-20 bg-[var(--bg-base)] border-t border-[var(--border)]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2.5">
            <span className="h-[1px] w-8 bg-[var(--border-strong)]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
              08 · Endorsements
            </span>
            <span className="h-[1px] w-8 bg-[var(--border-strong)]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-2">
            Worked together?{" "}
            <span className="font-serif italic font-normal text-3xl sm:text-4xl text-[var(--accent-primary)]">
              Leave a quick note.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Collaborator &amp; client notes help others understand how I build and communicate.
          </p>
        </div>

        <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center mx-auto">
                <FaCheckCircle size={26} />
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Thank you for your note!
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Your feedback has been received and appreciated.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-ghost text-sm mt-2 rounded-full cursor-pointer"
              >
                Submit another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Your Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRating(val)}
                      onMouseEnter={() => setHover(val)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`Rate ${val} out of 5 stars`}
                      className="p-1 transition-transform hover:scale-110 focus-ring rounded-lg cursor-pointer"
                    >
                      <FaStar
                        size={22}
                        className={
                          val <= (hover || rating)
                            ? "text-[var(--accent-primary)]"
                            : "text-[var(--border-strong)]"
                        }
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-name"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="review-name"
                  name="review_name"
                  autoComplete="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or company"
                  className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Review
                </label>
                <textarea
                  id="review-comment"
                  name="review_comment"
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience collaborating..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center w-full min-h-[46px] py-3 px-6 rounded-full bg-[var(--bg-surface-soft)] hover:bg-[#111827] dark:hover:bg-[#FAF9F6] text-[var(--text-primary)] hover:text-[#FAF9F6] dark:hover:text-[#0C0E14] border border-[var(--border-strong)] hover:border-transparent font-display font-bold text-sm transition-colors disabled:opacity-60 cursor-pointer focus-ring"
              >
                {submitting ? "Submitting..." : "Submit Endorsement"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewForm;
