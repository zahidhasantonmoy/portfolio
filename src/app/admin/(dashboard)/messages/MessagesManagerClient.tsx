"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  FiMail,
  FiTrash2,
  FiSearch,
  FiSend,
  FiChevronDown,
  FiInbox,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  status: "unread" | "read" | "replied" | string;
  created_at: string;
}

interface MessagesManagerClientProps {
  initialMessages: ContactMessage[];
  onMarkRead: (id: string) => Promise<void>;
  onMarkUnread: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

type CrmStage = "new" | "in_discussion" | "proposal_sent" | "hired" | "archived";

const STAGE_CONFIG: Record<CrmStage, { label: string; badgeClass: string }> = {
  new: {
    label: "New Inquiry",
    badgeClass: "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/35",
  },
  in_discussion: {
    label: "In Discussion",
    badgeClass: "bg-amber-500/15 text-amber-500 border-amber-500/35",
  },
  proposal_sent: {
    label: "Proposal Sent",
    badgeClass: "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] border-[var(--accent-secondary)]/35",
  },
  hired: {
    label: "Hired / Closed",
    badgeClass: "bg-emerald-500/15 text-emerald-500 border-emerald-500/35",
  },
  archived: {
    label: "Archived",
    badgeClass: "bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] border-[var(--border)]",
  },
};

export default function MessagesManagerClient({
  initialMessages,
  onMarkRead,
  onMarkUnread,
  onDelete,
}: MessagesManagerClientProps) {
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [search, setSearch] = useState("");
  const [selectedStage, setSelectedStage] = useState<string>("all");
  const [crmStages, setCrmStages] = useState<Record<string, CrmStage>>({});
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [openReplyMenuId, setOpenReplyMenuId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("admin_crm_stages");
      if (saved) setCrmStages(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const getStageForMessage = (msg: ContactMessage): CrmStage => {
    if (crmStages[msg.id]) return crmStages[msg.id];
    if (msg.status === "unread") return "new";
    if (msg.status === "replied") return "proposal_sent";
    return "in_discussion";
  };

  const updateStage = (id: string, stage: CrmStage) => {
    const updated = { ...crmStages, [id]: stage };
    setCrmStages(updated);
    try {
      localStorage.setItem("admin_crm_stages", JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (stage === "new") {
      onMarkUnread(id);
    } else {
      onMarkRead(id);
    }
    toast.success(`Updated stage to ${STAGE_CONFIG[stage].label}`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    setIsDeleting(id);
    try {
      await onDelete(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      toast.success("Message deleted");
    } catch {
      toast.error("Failed to delete message");
    } finally {
      setIsDeleting(null);
    }
  };

  const handleWhatsAppReply = (msg: ContactMessage) => {
    const phoneMatch = msg.message.match(/(\+?\d{10,14})/);
    const phone = phoneMatch ? phoneMatch[0].replace(/[^\d+]/g, "") : "";
    const text = encodeURIComponent(
      `Hi ${msg.name}, thank you for reaching out through my portfolio (zahidhasantonmoy.vercel.app)! Regarding your message: "${msg.message.slice(0, 60)}..." — I'd love to connect.`
    );

    if (phone) {
      window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
    } else {
      const inputPhone = prompt(
        "Enter client WhatsApp number (with country code, e.g., 8801700000000):"
      );
      if (inputPhone) {
        const cleanNumber = inputPhone.replace(/[^\d]/g, "");
        window.open(`https://wa.me/${cleanNumber}?text=${text}`, "_blank");
      }
    }
  };

  const handleEmailReply = (
    msg: ContactMessage,
    templateType: "welcome" | "meeting" | "proposal"
  ) => {
    const subject = `Re: Inquiry from ${msg.name} - Zahid Hasan Tonmoy`;
    let body = "";

    if (templateType === "welcome") {
      body = `Hi ${msg.name},\n\nThank you for reaching out through my portfolio website!\n\nI reviewed your note regarding:\n"${msg.message}"\n\nI would be glad to help. Could you share a few more details about your timeline and expectations?\n\nBest regards,\nZahid Hasan Tonmoy\nMERN Full Stack Developer & AI Agent Developer\nhttps://zahidhasantonmoy.vercel.app`;
    } else if (templateType === "meeting") {
      body = `Hi ${msg.name},\n\nThanks for your message! This sounds like an interesting project.\n\nAre you available for a quick 15-minute call or Google Meet this week to align on the technical requirements and project scope?\n\nLooking forward to speaking with you.\n\nBest,\nZahid Hasan Tonmoy`;
    } else {
      body = `Hi ${msg.name},\n\nFollowing up on your inquiry, I have prepared a proposal tailored to your requirements.\n\nYou can review my past work and engineering benchmarks here: https://zahidhasantonmoy.vercel.app\n\nLet me know if you have any questions!\n\nBest regards,\nZahid Hasan Tonmoy`;
    }

    const mailto = `mailto:${msg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setOpenReplyMenuId(null);
    updateStage(msg.id, "in_discussion");
  };

  const filteredMessages = messages.filter((msg) => {
    const stage = getStageForMessage(msg);
    if (selectedStage !== "all" && stage !== selectedStage) return false;

    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        msg.name.toLowerCase().includes(q) ||
        msg.email.toLowerCase().includes(q) ||
        msg.message.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const counts: Record<string, number> = { all: messages.length };
  (Object.keys(STAGE_CONFIG) as CrmStage[]).forEach((s) => {
    counts[s] = messages.filter((m) => getStageForMessage(m) === s).length;
  });

  return (
    <div className="max-w-6xl space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Audience / Lead CRM</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Client Inquiries &amp; Pipeline
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Track leads, update deal stages, and reply via email templates or WhatsApp.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <FiSearch
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] w-4 h-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, message..."
            className="input-field pl-10 py-2 text-xs"
          />
        </div>
      </div>

      {/* Stage Filter Rail */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedStage("all")}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs border whitespace-nowrap transition-all ${
            selectedStage === "all"
              ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
              : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)]"
          }`}
        >
          <span>All</span>
          <span className="opacity-75">{counts.all}</span>
        </button>

        {(Object.entries(STAGE_CONFIG) as [CrmStage, (typeof STAGE_CONFIG)[CrmStage]][]).map(
          ([stageKey, config]) => {
            const active = selectedStage === stageKey;
            return (
              <button
                key={stageKey}
                type="button"
                onClick={() => setSelectedStage(stageKey)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs border whitespace-nowrap transition-all ${
                  active
                    ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{config.label}</span>
                <span className="opacity-75">{counts[stageKey] || 0}</span>
              </button>
            );
          }
        )}
      </div>

      {/* Messages Feed */}
      <div className="space-y-4">
        {filteredMessages.length === 0 ? (
          <div
            className="text-center py-16 rounded-2xl border border-dashed border-[var(--border-strong)]"
            style={{ background: "var(--bg-surface)" }}
          >
            <FiInbox className="w-8 h-8 text-[var(--text-muted)] mx-auto mb-3" />
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              No inquiries in this stage
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Try another stage filter or clear your search query.
            </p>
          </div>
        ) : (
          filteredMessages.map((msg) => {
            const currentStage = getStageForMessage(msg);
            const stageInfo = STAGE_CONFIG[currentStage] || STAGE_CONFIG.new;
            const isMenuOpen = openReplyMenuId === msg.id;

            return (
              <article
                key={msg.id}
                className={`p-5 sm:p-6 rounded-2xl border shadow-card transition-colors ${
                  currentStage === "new"
                    ? "border-[var(--accent-primary)]/45 border-l-[3px] border-l-[var(--accent-primary)]"
                    : "border-[var(--border)]"
                }`}
                style={{ background: "var(--bg-surface)" }}
              >
                {/* Top Meta Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                        {msg.name}
                      </h3>

                      <select
                        value={currentStage}
                        onChange={(e) => updateStage(msg.id, e.target.value as CrmStage)}
                        aria-label="Update CRM pipeline stage"
                        className={`font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border cursor-pointer focus:outline-none ${stageInfo.badgeClass}`}
                        style={{ backgroundColor: "var(--bg-base)" }}
                      >
                        <option value="new">New Inquiry</option>
                        <option value="in_discussion">In Discussion</option>
                        <option value="proposal_sent">Proposal Sent</option>
                        <option value="hired">Hired / Closed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>

                    <a
                      href={`mailto:${msg.email}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                    >
                      <FiMail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{msg.email}</span>
                    </a>
                  </div>

                  <span className="font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                    {new Date(msg.created_at).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                {/* Body */}
                <div
                  className="p-4 rounded-xl border border-[var(--border)] text-xs sm:text-sm text-[var(--text-primary)] whitespace-pre-wrap break-words leading-relaxed"
                  style={{ background: "var(--bg-base)" }}
                >
                  {msg.message}
                </div>

                {/* Bottom Action Toolbar */}
                <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleWhatsAppReply(msg)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 text-xs font-semibold transition-colors"
                    >
                      <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </button>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setOpenReplyMenuId(isMenuOpen ? null : msg.id)}
                        className="btn-primary px-3.5 py-1.5 text-xs"
                      >
                        <FiSend className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reply Email</span>
                        <FiChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      {isMenuOpen && (
                        <div
                          className="absolute left-0 bottom-full mb-1.5 w-60 rounded-xl border border-[var(--border-strong)] shadow-xl p-1.5 z-20 space-y-1"
                          style={{ background: "var(--bg-surface)" }}
                        >
                          <button
                            type="button"
                            onClick={() => handleEmailReply(msg, "welcome")}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)] transition-colors"
                          >
                            Welcome &amp; Acknowledge
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEmailReply(msg, "meeting")}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)] transition-colors"
                          >
                            Request 15-min Scope Call
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEmailReply(msg, "proposal")}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)] transition-colors"
                          >
                            Send Portfolio &amp; Proposal
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        currentStage === "new"
                          ? updateStage(msg.id, "in_discussion")
                          : updateStage(msg.id, "new")
                      }
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      {currentStage === "new" ? "Mark Read" : "Mark Unread"}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(msg.id)}
                      disabled={isDeleting === msg.id}
                      title="Delete Message"
                      className="p-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition-colors disabled:opacity-50"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
