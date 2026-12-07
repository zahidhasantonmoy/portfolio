"use client";

import React from "react";
import { DocumentTextIcon } from "@heroicons/react/24/outline";

interface ResumeTriggerButtonProps {
  label?: string;
  className?: string;
  purpose?: string;
}

export default function ResumeTriggerButton({
  label = "Request Resume",
  className = "btn-ghost text-sm sm:text-base",
  purpose,
}: ResumeTriggerButtonProps) {
  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent("open-resume-drawer", purpose ? { detail: { purpose } } : undefined)
    );
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
