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
      className="py-20 sm:py-24 bg-[var(--bg-surface-soft)] border-y border-[var(--border)]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="ocean-pill mb-3">07 · Feedback</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] mb-2">
            Worked together? Leave a quick review.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Client &amp; collaborator notes help others understand how I build and communicate.
          </p>
        </div>

        <div className="ocean-card rounded-3xl p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#CAF0F8] dark:bg-[#0077B6]/30 text-[#0077B6] dark:text-[#00B4D8] flex items-center justify-center mx-auto">
                <FaCheckCircle size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Thank you for your review!
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Your feedback has been received and appreciated.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-ghost text-sm mt-2"
              >
                Submit another review
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Your Rating
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRating(val)}
                      onMouseEnter={() => setHover(val)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`Rate ${val} out of 5 stars`}
                      className="p-1 transition-transform hover:scale-110 focus-ring rounded-lg"
                    >
                      <FaStar
                        size={26}
                        className={
                          val <= (hover || rating)
                            ? "text-[#00B4D8]"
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
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience collaborating..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full py-3.5 text-sm disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewForm;
