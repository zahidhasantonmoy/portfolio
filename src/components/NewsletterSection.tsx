"use client";

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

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
        toast.error(data.error || 'Could not subscribe right now.');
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
      className="py-16 sm:py-20 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2.5">
            <span className="section-eyebrow">Dispatches</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Occasional notes on full-stack systems &amp; AI agents.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-lg">
              Architecture breakdowns, lessons from shipped builds, and tutorials in English &amp; বাংলা. Zero noise.
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            {subscribed ? (
              <div className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] text-[var(--accent-primary)] text-sm font-medium">
                <FiCheck className="w-4 h-4" aria-hidden="true" />
                <span>You&apos;re on the list. Thank you for subscribing.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="input-field flex-1"
                />
                <button type="submit" disabled={loading} className="btn-primary whitespace-nowrap">
                  <span>{loading ? 'Joining...' : 'Subscribe'}</span>
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
