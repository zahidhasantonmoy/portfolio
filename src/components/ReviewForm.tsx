"use client";

import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { FiCheck, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const ReviewForm = () => {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setRating(0);
    setName('');
    setComment('');
  };

  return (
    <section
      id="review"
      className="py-10 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              Worked together or explored my work?
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Leave a quick review or endorsement — it helps other teams understand my workflow.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="btn-ghost px-4 py-2 text-xs self-start sm:self-auto"
            aria-expanded={open}
          >
            <span>{open ? 'Hide Review Form' : 'Leave a Review'}</span>
            {open ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {open && (
          <div className="mt-6 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
            {submitted ? (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-[var(--accent-primary)]">
                  <FiCheck className="w-5 h-5" aria-hidden="true" />
                  <span className="text-sm font-medium">Thank you! Your feedback has been recorded.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono underline text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Rating
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((ratingValue) => (
                      <button
                        key={ratingValue}
                        type="button"
                        onClick={() => setRating(ratingValue)}
                        onMouseEnter={() => setHover(ratingValue)}
                        onMouseLeave={() => setHover(0)}
                        aria-label={`Rate ${ratingValue} out of 5`}
                        className="p-1 focus-ring rounded"
                      >
                        <FaStar
                          size={20}
                          color={ratingValue <= (hover || rating) ? '#F59E0B' : 'var(--border-strong)'}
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
                  placeholder="Your name"
                  aria-label="Your name"
                  className="input-field"
                />
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={3}
                  placeholder="Share your experience..."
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
    </section>
  );
};

export default ReviewForm;
