"use client";

import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiCheck, FiChevronDown, FiChevronUp, FiMessageSquare } from "react-icons/fi";
import { useAudio } from "@/hooks/useAudio";

const ReviewForm = () => {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { playClick, playSuccess } = useAudio();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    playSuccess();
    setRating(0);
    setName("");
    setComment("");
  };

  return (
    <section
      id="review"
      className="pb-16 sm:pb-20"
      style={{ background: "var(--bg-base)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl border border-[var(--border)] p-5 sm:p-6 transition-colors"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span
                className="w-10 h-10 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)] flex-shrink-0"
                style={{ background: "var(--bg-base)" }}
              >
                <FiMessageSquare className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-[var(--text-primary)]">
                  Worked together or explored my builds?
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                  Leave a quick endorsement or feedback note — helps future teams gauge collaboration quality.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(!open);
                playClick();
              }}
              className="btn-ghost px-4 py-2 text-xs self-start sm:self-auto flex-shrink-0"
              aria-expanded={open}
            >
              <span>{open ? "Close Form" : "Leave a Review"}</span>
              {open ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {open && (
            <div
              className="mt-6 pt-6 border-t border-[var(--border)] max-w-2xl"
            >
              {submitted ? (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] p-4">
                  <div className="flex items-center gap-3 text-[var(--accent-primary)]">
                    <FiCheck className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      Thank you! Your feedback has been recorded.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      playClick();
                    }}
                    className="text-xs font-mono underline text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Write another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Overall Rating
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((ratingValue) => (
                        <button
                          key={ratingValue}
                          type="button"
                          onClick={() => {
                            setRating(ratingValue);
                            playClick();
                          }}
                          onMouseEnter={() => setHover(ratingValue)}
                          onMouseLeave={() => setHover(0)}
                          aria-label={`Rate ${ratingValue} out of 5`}
                          className="p-1 focus-ring rounded cursor-pointer"
                        >
                          <FaStar
                            size={20}
                            color={
                              ratingValue <= (hover || rating)
                                ? "#F59E0B"
                                : "var(--border-strong)"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Your name or organization"
                    aria-label="Your name"
                    className="input-field"
                  />

                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    rows={3}
                    placeholder="Share your experience working together..."
                    aria-label="Your review"
                    className="input-field resize-none"
                  />

                  <button type="submit" className="btn-primary px-5 py-2.5 text-xs">
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewForm;
