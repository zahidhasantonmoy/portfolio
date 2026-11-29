"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';

const ReviewForm = () => {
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
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="section-eyebrow mb-4">Feedback</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Leave a <span className="gradient-text">Review</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Worked together or explored my projects? Share your experience.
          </p>
        </motion.div>

        <div className="surface-card rounded-2xl p-6 sm:p-8 bg-[var(--bg-base)]">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 rounded-2xl bg-[var(--success)]/10 text-[var(--success)] inline-flex items-center justify-center mb-4">
                <FiCheckCircle className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">Thank You!</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-6">
                Your feedback has been submitted successfully.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-ghost text-sm"
              >
                Submit another review
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((ratingValue) => (
                    <button
                      key={ratingValue}
                      type="button"
                      onClick={() => setRating(ratingValue)}
                      onMouseEnter={() => setHover(ratingValue)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`Rate ${ratingValue} out of 5 stars`}
                      className="p-1 focus-ring rounded-md"
                    >
                      <FaStar
                        size={24}
                        className="transition-colors duration-150"
                        color={ratingValue <= (hover || rating) ? '#F59E0B' : 'var(--border-strong)'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="review-name" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="review-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="input-field"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  Comment
                </label>
                <textarea
                  id="review-comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Share your experience..."
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3.5 text-sm">
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewForm;
