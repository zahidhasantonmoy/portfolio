"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { EnvelopeIcon, CheckIcon } from "@heroicons/react/24/outline";

const EMAIL = "zahidhasantonmoy.dev@gmail.com";

export default function CopyEmailLink({
  className = "",
  label = "Copy Email",
}: {
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => {
        setCopied(true);
        toast.success("Email copied to clipboard");
        window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        window.location.href = `mailto:${EMAIL}`;
      });
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={
        className ||
        "inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors focus-ring rounded-md cursor-pointer"
      }
      aria-label="Copy email address"
    >
      {copied ? (
        <>
          <CheckIcon className="w-4 h-4 text-[var(--success)]" aria-hidden="true" />
          <span className="text-[var(--success)]">Copied</span>
        </>
      ) : (
        <>
          <EnvelopeIcon className="w-4 h-4" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
