"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheck, FaGithub, FaLinkedin, FaMedium, FaDev, FaCoffee } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAudio } from '@/hooks/useAudio';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { playSwoosh, playSuccess } = useAudio();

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
      toast.success('Message sent successfully!');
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
      className="py-20 sm:py-24 border-t border-[var(--border)] relative overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-eyebrow mb-4">Contact</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Let&apos;s build something <span className="gradient-text">together</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Have a project in mind, a freelance inquiry, or a full-time opportunity? Send a message and I&apos;ll reply promptly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                Direct Contact
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Available for remote collaboration worldwide &amp; on-site in Dhaka.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:zahidhasantonmoy.dev@gmail.com"
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FaEnvelope size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider">Email</p>
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                    zahidhasantonmoy.dev@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+8801850077786"
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-base)] hover:border-[var(--success)] transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[var(--success)]/10 text-[var(--success)] flex items-center justify-center flex-shrink-0">
                  <FaPhone size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">+880 1850 077786</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-base)]">
                <span className="w-10 h-10 rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider">Location</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[var(--border)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { href: 'https://github.com/zahidhasantonmoy', label: 'GitHub', icon: FaGithub },
                  { href: 'https://www.linkedin.com/in/zahidhasantonmoy/', label: 'LinkedIn', icon: FaLinkedin },
                  { href: 'https://medium.com/@zahidhasantonmoy', label: 'Medium', icon: FaMedium },
                  { href: 'https://dev.to/zahidhasantonmoy', label: 'DEV.to', icon: FaDev },
                  { href: 'https://buymeacoffee.com/zahidhasantonmoy', label: 'Coffee', icon: FaCoffee },
                ].map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <Icon size={13} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  viewport={{ once: true }}
                  className="surface-card rounded-2xl p-6 sm:p-8"
                >
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-5">
                    Send a Message
                  </h3>
                  <form onSubmit={sendEmail} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="user_name" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                          Name
                        </label>
                        <input
                          type="text"
                          id="user_name"
                          name="user_name"
                          required
                          className="input-field"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="user_email" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          id="user_email"
                          name="user_email"
                          required
                          className="input-field"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        className="input-field resize-none"
                        placeholder="Tell me about your project, timeline, or idea..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full py-3.5 text-sm"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <FaPaperPlane className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="surface-card rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[360px]"
                  style={{ borderColor: 'rgba(34, 197, 94, 0.35)' }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-[var(--success)]/10 text-[var(--success)] flex items-center justify-center mb-5">
                    <FaCheck className="text-2xl" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-md mb-7">
                    Thanks for reaching out. I&apos;ve received your message and will get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="btn-ghost text-sm"
                  >
                    Send another message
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
