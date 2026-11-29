"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCheck, FiCopy, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAudio } from '@/hooks/useAudio';

const EMAIL = 'zahidhasantonmoy.dev@gmail.com';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const { playSwoosh, playSuccess } = useAudio();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy email');
    }
  };

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    const name = String(formData.get('user_name') || '').trim();
    const email = String(formData.get('user_email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      toast.error('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    playSwoosh();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to send message');
      }

      setIsSuccess(true);
      playSuccess();
      toast.success('Message sent!');
      formElement.reset();
    } catch (error) {
      console.error(error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Cols — Direct Invitation & Copyable Contact */}
          <div className="lg:col-span-5 space-y-6">
            <span className="section-eyebrow">07 / Inquiry Studio</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]">
              Have a project or role in mind?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Available for full-stack MERN/Next.js builds, custom AI agent integrations, freelance contracts, and full-time engineering roles.
            </p>

            {/* Hairline Direct Contact List */}
            <div className="pt-4 border-t border-[var(--border)] divide-y divide-[var(--border)]">
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FiMail className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm font-mono text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate transition-colors"
                  >
                    {EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors flex-shrink-0"
                >
                  {copied ? <FiCheck className="w-3.5 h-3.5" /> : <FiCopy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="py-4 flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                <a
                  href="tel:+8801850077786"
                  className="text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  +880 1850 077786
                </a>
              </div>

              <div className="py-4 flex items-center gap-3">
                <FiMapPin className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                <span className="text-sm text-[var(--text-secondary)]">Dhaka, Bangladesh &middot; Remote Worldwide</span>
              </div>
            </div>
          </div>

          {/* Right 7 Cols — Clean Form Surface */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  viewport={{ once: true }}
                  onSubmit={sendEmail}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-base)] p-6 sm:p-9 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="user_name" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="user_name"
                        name="user_name"
                        required
                        className="input-field"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="user_email" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="user_email"
                        name="user_email"
                        required
                        className="input-field"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Project Brief or Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Share your scope, timeline, or how we can collaborate..."
                    />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3.5">
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[var(--accent-primary)]/40 bg-[var(--bg-base)] p-10 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center">
                    <FiCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Message received
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                    Thank you for reaching out. I&apos;ll review your note and get back to you promptly.
                  </p>
                  <button type="button" onClick={() => setIsSuccess(false)} className="btn-ghost text-xs mt-2">
                    Send another note
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
