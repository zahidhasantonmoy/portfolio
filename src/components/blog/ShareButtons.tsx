"use client";

import { useEffect, useState } from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiCheck, FiLink } from "react-icons/fi";
import { toast } from "react-hot-toast";

export default function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  if (!url) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const shareLinks = [
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      name: "Twitter / X",
      icon: <FaTwitter className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    },
    {
      name: "Facebook",
      icon: <FaFacebookF className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(title + " " + url)}`,
    },
  ];

  return (
    <div className="flex flex-col gap-3 items-center">
      <span className="font-mono text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest hidden md:block">
        Share
      </span>
      <div className="flex md:flex-col gap-2">
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${link.name}`}
            title={`Share on ${link.name}`}
            className="w-9 h-9 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors focus-ring"
            style={{ background: "var(--bg-surface)" }}
          >
            {link.icon}
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label="Copy link"
          title="Copy link to clipboard"
          style={{
            background: copied ? "var(--accent-soft)" : "var(--bg-surface)",
          }}
          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors focus-ring cursor-pointer ${
            copied
              ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
              : "border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
          }`}
        >
          {copied ? (
            <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <FiLink className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
