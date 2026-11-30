"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  FiDatabase,
  FiUploadCloud,
  FiDownloadCloud,
  FiDownload,
  FiUpload,
  FiX,
  FiCheckCircle,
  FiAlertTriangle,
  FiShield,
  FiRefreshCw,
  FiFileText,
} from "react-icons/fi";
import toast from "react-hot-toast";

interface CloudBackupItem {
  public_id: string;
  name: string;
  bytes: number;
  created_at: string;
  url: string;
  secure_url: string;
}

interface RestoreSummaryCounts {
  categories: { inserted: number; updated: number; skipped: number };
  tags: { inserted: number; updated: number; skipped: number };
  posts: { inserted: number; updated: number; skipped: number };
  post_tags: { inserted: number; skipped: number };
  development_logs: { inserted: number; updated: number; skipped: number };
  projects: { inserted: number; updated: number; skipped: number };
  skills: { inserted: number; updated: number; skipped: number };
  subscribers: { inserted: number; updated: number; skipped: number };
  contact_messages: { inserted: number; skipped: number };
}

interface RestoreSummary {
  success: boolean;
  strategy: "skip_existing" | "overwrite";
  counts: RestoreSummaryCounts;
  errors: string[];
}

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestoreSuccess?: () => void;
}

export default function BackupModal({ isOpen, onClose, onRestoreSuccess }: BackupModalProps) {
  const [activeTab, setActiveTab] = useState<"export" | "restore" | "cloud">("export");

  const [cloudBackups, setCloudBackups] = useState<CloudBackupItem[]>([]);
  const [isCloudConfigured, setIsCloudConfigured] = useState<boolean>(true);
  const [isLoadingCloudList, setIsLoadingCloudList] = useState<boolean>(false);
  const [isSavingToCloud, setIsSavingToCloud] = useState<boolean>(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [parsedJson, setParsedJson] = useState<any | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [restoreStrategy, setRestoreStrategy] = useState<"skip_existing" | "overwrite">(
    "skip_existing"
  );
  const [isRestoring, setIsRestoring] = useState<boolean>(false);
  const [restoreResult, setRestoreResult] = useState<RestoreSummary | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchCloudBackups = async () => {
    setIsLoadingCloudList(true);
    try {
      const res = await fetch("/api/admin/backup/cloud");
      const data = await res.json();
      if (res.ok) {
        setIsCloudConfigured(data.configured !== false);
        setCloudBackups(data.backups || []);
      } else {
        toast.error(data.error || "Failed to load cloud backups");
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to connect to Cloudinary backup endpoint");
    } finally {
      setIsLoadingCloudList(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCloudBackups();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveToCloudinary = async () => {
    setIsSavingToCloud(true);
    const toastId = toast.loading("Creating database snapshot & uploading to Cloudinary...");
    try {
      const res = await fetch("/api/admin/backup/cloud", { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Cloud snapshot saved to Cloudinary!", { id: toastId });
        await fetchCloudBackups();
      } else {
        toast.error(data.error || "Cloud upload failed", { id: toastId });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to save to Cloudinary", { id: toastId });
    } finally {
      setIsSavingToCloud(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    processSelectedFile(file);
  };

  const processSelectedFile = (file: File) => {
    if (!file.name.endsWith(".json")) {
      toast.error("Please upload a valid .json backup file");
      return;
    }

    setSelectedFile(file);
    setParseError(null);
    setRestoreResult(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid JSON structure");
        }
        setParsedJson(parsed);
      } catch (err: any) {
        setParseError(`Failed to parse JSON: ${err.message}`);
        setParsedJson(null);
      }
    };
    reader.onerror = () => {
      setParseError("Failed to read file.");
      setParsedJson(null);
    };
    reader.readAsText(file);
  };

  const handleExecuteRestore = async () => {
    if (!parsedJson) {
      toast.error("Please select a valid backup JSON file first.");
      return;
    }

    if (
      restoreStrategy === "overwrite" &&
      !window.confirm(
        "WARNING: Overwrite mode will update existing records in your database with values from this backup file. Are you sure you want to proceed?"
      )
    ) {
      return;
    }

    setIsRestoring(true);
    const toastId = toast.loading(
      `Restoring database records (${restoreStrategy === "skip_existing" ? "Safe Mode" : "Overwrite Mode"})...`
    );

    try {
      const res = await fetch("/api/admin/backup/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload: parsedJson, strategy: restoreStrategy }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Database restore completed!", { id: toastId });
        setRestoreResult(data.summary);
        if (onRestoreSuccess) onRestoreSuccess();
      } else {
        toast.error(data.error || "Restore failed", { id: toastId });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to execute restore", { id: toastId });
    } finally {
      setIsRestoring(false);
    }
  };

  const handleCloudRestore = async (backupItem: CloudBackupItem) => {
    if (
      !window.confirm(
        `Restore from cloud snapshot:\n"${backupItem.name}"?\n\nThis will import missing data into your database.`
      )
    ) {
      return;
    }

    setIsRestoring(true);
    const toastId = toast.loading("Fetching snapshot from Cloudinary & restoring...");

    try {
      const res = await fetch("/api/admin/backup/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cloudinary_url: backupItem.secure_url,
          strategy: "skip_existing",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Cloud snapshot restored successfully!", { id: toastId });
        setRestoreResult(data.summary);
        setActiveTab("restore");
        if (onRestoreSuccess) onRestoreSuccess();
      } else {
        toast.error(data.error || "Cloud restore failed", { id: toastId });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to execute cloud restore", { id: toastId });
    } finally {
      setIsRestoring(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (!bytes || bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const parsedData = parsedJson?.data || parsedJson;
  const postsCount = Array.isArray(parsedData?.posts)
    ? parsedData.posts.length
    : parsedJson?.stats?.total_posts || 0;
  const devLogsCount = Array.isArray(parsedData?.development_logs)
    ? parsedData.development_logs.length
    : Array.isArray(parsedData?.dev_logs)
      ? parsedData.dev_logs.length
      : parsedJson?.stats?.total_dev_logs || 0;
  const projectsCount = Array.isArray(parsedData?.projects)
    ? parsedData.projects.length
    : parsedJson?.stats?.total_projects || 0;
  const categoriesCount = Array.isArray(parsedData?.categories)
    ? parsedData.categories.length
    : parsedJson?.stats?.total_categories || 0;
  const tagsCount = Array.isArray(parsedData?.tags)
    ? parsedData.tags.length
    : parsedJson?.stats?.total_tags || 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="rounded-3xl border border-[var(--border-strong)] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto"
        style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between gap-3 sticky top-0 z-10"
          style={{ background: "var(--bg-base)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center border border-[var(--accent-primary)]/30">
              <FiDatabase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)] tracking-tight">
                Database Backup &amp; Recovery
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Export JSON, restore safely, or sync snapshots with Cloudinary
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center"
            style={{ background: "var(--bg-surface)" }}
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Bar */}
        <div
          className="flex border-b border-[var(--border)] px-6 overflow-x-auto"
          style={{ background: "var(--bg-base)" }}
        >
          {(
            [
              { key: "export", label: "Export & Snapshot", icon: FiDownload },
              { key: "restore", label: "Restore from File", icon: FiUpload },
              {
                key: "cloud",
                label: "Cloud Snapshots",
                icon: FiUploadCloud,
                count: cloudBackups.length,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 py-3 px-4 border-b-2 font-mono text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {"count" in tab && tab.count > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] text-[10px]">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === "export" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className="rounded-2xl border border-[var(--border)] p-5 flex flex-col justify-between gap-5"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center mb-1">
                      <FiDownload className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-[var(--text-primary)]">
                      Download Local JSON
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Export an offline JSON archive containing all posts, dev logs, projects, skills, and subscribers.
                    </p>
                  </div>

                  <a
                    href="/api/admin/backup"
                    download="zahid-portfolio-backup.json"
                    className="btn-primary w-full py-2.5 text-xs"
                  >
                    <FiDownload className="w-3.5 h-3.5" />
                    <span>Download JSON Backup</span>
                  </a>
                </div>

                <div
                  className="rounded-2xl border border-[var(--border)] p-5 flex flex-col justify-between gap-5"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] inline-flex items-center justify-center mb-1">
                      <FiUploadCloud className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-[var(--text-primary)]">
                      Upload Snapshot to Cloudinary
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Store a persistent raw backup in{" "}
                      <code className="font-mono text-[11px] text-[var(--accent-primary)]">
                        portfolio_backups/
                      </code>{" "}
                      for instant cloud recovery.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveToCloudinary}
                    disabled={isSavingToCloud}
                    className="btn-ghost w-full py-2.5 text-xs disabled:opacity-50"
                  >
                    <FiRefreshCw
                      className={`w-3.5 h-3.5 ${isSavingToCloud ? "animate-spin" : ""}`}
                    />
                    <span>{isSavingToCloud ? "Uploading..." : "Save Cloud Snapshot"}</span>
                  </button>
                </div>
              </div>

              <div
                className="rounded-2xl border border-[var(--border)] p-4 text-xs space-y-3"
                style={{ background: "var(--bg-base)" }}
              >
                <div className="flex items-center gap-2 font-mono font-bold text-[var(--text-primary)]">
                  <FiShield className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>Full Neon PostgreSQL Coverage</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
                  {[
                    "Blog Posts & Drafts",
                    "Dev Journal Logs",
                    "Categories & Tags",
                    "Portfolio Projects",
                    "Skills & Tech Stack",
                    "Subscribers",
                    "Contact Inquiries",
                    "Table Relations",
                  ].map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1.5 rounded-lg border border-[var(--border)] truncate"
                      style={{ background: "var(--bg-surface)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "restore" && (
            <div className="space-y-5">
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[var(--border-strong)] hover:border-[var(--accent-primary)] rounded-2xl p-7 text-center cursor-pointer transition-colors flex flex-col items-center gap-2"
                style={{ background: "var(--bg-base)" }}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".json"
                  className="hidden"
                />
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                  <FiUpload className="w-5 h-5" />
                </div>
                <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {selectedFile
                    ? selectedFile.name
                    : "Click or drag & drop a JSON backup file"}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Accepts .json backups exported from Studio CMS
                </p>
              </div>

              {parseError && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
                  <FiAlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{parseError}</span>
                </div>
              )}

              {parsedJson && (
                <div
                  className="rounded-2xl border border-[var(--border)] p-5 space-y-4"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--text-primary)]">
                      <FiFileText className="w-4 h-4 text-[var(--accent-primary)]" />
                      <span>Backup Contents Verified</span>
                    </span>
                    {parsedJson.exported_at && (
                      <span
                        className="font-mono text-[10px] text-[var(--text-muted)]"
                        suppressHydrationWarning
                      >
                        Exported: {new Date(parsedJson.exported_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { label: "Posts", count: postsCount },
                      { label: "Dev Logs", count: devLogsCount },
                      { label: "Projects", count: projectsCount },
                      { label: "Taxonomies", count: categoriesCount + tagsCount },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="p-3 rounded-xl border border-[var(--border)]"
                        style={{ background: "var(--bg-surface)" }}
                      >
                        <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                          {s.label}
                        </p>
                        <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                          {s.count}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                      Restore Strategy
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <label
                        className={`p-3.5 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-colors ${
                          restoreStrategy === "skip_existing"
                            ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                            : "border-[var(--border)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="strategy"
                          value="skip_existing"
                          checked={restoreStrategy === "skip_existing"}
                          onChange={() => setRestoreStrategy("skip_existing")}
                          className="mt-0.5"
                        />
                        <div>
                          <p className="font-semibold text-[var(--accent-primary)]">
                            Safe Mode (Skip Existing)
                          </p>
                          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                            Imports missing entries and leaves existing data untouched.
                          </p>
                        </div>
                      </label>

                      <label
                        className={`p-3.5 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-colors ${
                          restoreStrategy === "overwrite"
                            ? "border-amber-500 bg-amber-500/10"
                            : "border-[var(--border)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="strategy"
                          value="overwrite"
                          checked={restoreStrategy === "overwrite"}
                          onChange={() => setRestoreStrategy("overwrite")}
                          className="mt-0.5"
                        />
                        <div>
                          <p className="font-semibold text-amber-500">Overwrite Existing</p>
                          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                            Updates matching records with values from this backup file.
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleExecuteRestore}
                    disabled={isRestoring}
                    className="btn-primary w-full py-2.5 text-xs disabled:opacity-50"
                  >
                    <FiShield className="w-3.5 h-3.5" />
                    <span>{isRestoring ? "Restoring Database..." : "Start Database Restore"}</span>
                  </button>
                </div>
              )}

              {restoreResult && (
                <div
                  className="rounded-2xl border border-[var(--accent-primary)]/40 p-4 space-y-3"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-primary)]">
                    <FiCheckCircle className="w-4 h-4" />
                    <span>Restore Summary ({restoreResult.strategy})</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-[10px] uppercase text-[var(--text-muted)]">
                          <th className="py-2 px-2">Entity</th>
                          <th className="py-2 px-2 text-right text-emerald-500">Inserted</th>
                          <th className="py-2 px-2 text-right text-amber-500">Updated</th>
                          <th className="py-2 px-2 text-right">Skipped</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)] text-[11px]">
                        {(
                          [
                            ["Categories", restoreResult.counts.categories],
                            ["Tags", restoreResult.counts.tags],
                            ["Posts & Blogs", restoreResult.counts.posts],
                            ["Dev Journals", restoreResult.counts.development_logs],
                            ["Projects", restoreResult.counts.projects],
                            ["Skills", restoreResult.counts.skills],
                            ["Subscribers", restoreResult.counts.subscribers],
                          ] as const
                        ).map(([label, counts]) => (
                          <tr key={label}>
                            <td className="py-1.5 px-2 text-[var(--text-primary)]">{label}</td>
                            <td className="py-1.5 px-2 text-right text-emerald-500">
                              {counts.inserted}
                            </td>
                            <td className="py-1.5 px-2 text-right text-amber-500">
                              {counts.updated}
                            </td>
                            <td className="py-1.5 px-2 text-right text-[var(--text-muted)]">
                              {counts.skipped}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "cloud" && (
            <div className="space-y-4">
              <div
                className="p-3.5 rounded-xl border border-[var(--accent-primary)]/30 flex items-center gap-3 text-xs"
                style={{ background: "var(--accent-soft)" }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    Automated Weekly Backup Active
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Runs every Sunday at 00:00 UTC via Vercel Cron with Telegram confirmation.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-sm text-[var(--text-primary)]">
                    Stored Cloud Snapshots
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Cloudinary folder{" "}
                    <code className="font-mono text-[11px] text-[var(--accent-primary)]">
                      portfolio_backups/
                    </code>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={fetchCloudBackups}
                    disabled={isLoadingCloudList}
                    title="Refresh snapshots"
                    className="btn-ghost p-2"
                  >
                    <FiRefreshCw
                      className={`w-3.5 h-3.5 ${isLoadingCloudList ? "animate-spin" : ""}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveToCloudinary}
                    disabled={isSavingToCloud}
                    className="btn-primary px-3.5 py-2 text-xs disabled:opacity-50"
                  >
                    <FiUploadCloud className="w-3.5 h-3.5" />
                    <span>{isSavingToCloud ? "Creating..." : "New Snapshot"}</span>
                  </button>
                </div>
              </div>

              {!isCloudConfigured ? (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <FiAlertTriangle className="w-4 h-4" />
                    <span>Cloudinary Credentials Missing</span>
                  </div>
                  <pre className="p-3 rounded-lg bg-black/80 text-white text-[11px] font-mono overflow-x-auto">
                    {`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=...\nCLOUDINARY_BACKUP_KEY=...\nCLOUDINARY_BACKUP_SECRET=...`}
                  </pre>
                </div>
              ) : isLoadingCloudList ? (
                <div className="py-12 text-center font-mono text-xs text-[var(--text-muted)]">
                  Loading cloud snapshots...
                </div>
              ) : cloudBackups.length === 0 ? (
                <div
                  className="py-10 text-center rounded-2xl border border-dashed border-[var(--border-strong)] p-6 space-y-1"
                  style={{ background: "var(--bg-base)" }}
                >
                  <FiUploadCloud className="w-7 h-7 mx-auto mb-2 text-[var(--text-muted)]" />
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    No cloud snapshots yet
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Click &ldquo;New Snapshot&rdquo; above to upload your first database backup.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {cloudBackups.map((b) => (
                    <div
                      key={b.public_id}
                      className="p-3.5 rounded-xl border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <FiFileText className="w-3.5 h-3.5 text-[var(--accent-primary)] flex-shrink-0" />
                          <span className="font-mono font-semibold text-[var(--text-primary)] truncate text-[11px]">
                            {b.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] mt-1 font-mono">
                          <span>{formatBytes(b.bytes)}</span>
                          <span>&middot;</span>
                          <span suppressHydrationWarning>
                            {new Date(b.created_at).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <a
                          href={b.secure_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost px-3 py-1.5 text-[11px]"
                        >
                          <FiDownload className="w-3 h-3" />
                          <span>Download</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCloudRestore(b)}
                          disabled={isRestoring}
                          className="btn-primary px-3 py-1.5 text-[11px] disabled:opacity-50"
                        >
                          <FiDownloadCloud className="w-3.5 h-3.5" />
                          <span>Restore</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-3.5 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]"
          style={{ background: "var(--bg-base)" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <FiShield className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>PostgreSQL &amp; Cloudinary Engine</span>
          </span>

          <button type="button" onClick={onClose} className="btn-ghost px-4 py-1.5 text-xs">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
