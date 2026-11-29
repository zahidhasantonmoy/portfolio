"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiMail, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error('Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || 'Could not subscribe right now. Please try again.');
      } else {
        setSubscribed(true);
        setEmail('');
        toast.success(data.message || 'Subscribed! Welcome aboard.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="Newsletter signup"
      className="py-16 sm:py-20 relative overflow-hidden border-t border-[var(--border)]"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="surface-card rounded-3xl p-7 sm:p-10 md:p-12 relative overflow-hidden"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20"
            style={{ background: 'radial-gradient(circle, var(--accent-primary), transparent 70%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-15"
            style={{ background: 'radial-gradient(circle, var(--accent-secondary), transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <span className="section-eyebrow mb-4">
                <FiMail className="w-3.5 h-3.5" aria-hidden="true" />
                Newsletter
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2.5">
                Engineering notes, straight to your inbox
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Practical guides on MERN architecture, Next.js performance, AI agents, and lessons from real production projects. No spam.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[360px]">
              {subscribed ? (
                <div className="flex items-center gap-3 p-4 rounded-2xl border border-[var(--success)]/30 bg-[var(--success)]/10 text-[var(--success)] text-sm font-medium">
                  <FiCheckCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  <span>You&apos;re subscribed! Thanks for joining.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="input-field flex-1"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary whitespace-nowrap"
                  >
                    <span>{loading ? 'Joining...' : 'Subscribe'}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
