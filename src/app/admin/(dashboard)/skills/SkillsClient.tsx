"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from "react-icons/fi";

type Skill = {
  id: string;
  category: "frontend" | "backend" | "tools" | string;
  name: string;
  icon: string;
  proficiency: number;
  display_order: number;
};

const CATEGORIES = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "tools", label: "Tools & Others" },
];

export default function SkillsClient({ initialSkills }: { initialSkills: Skill[] }) {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSkill, setCurrentSkill] = useState<Partial<Skill>>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const url = currentSkill.id ? `/api/admin/skills/${currentSkill.id}` : `/api/admin/skills`;
      const method = currentSkill.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentSkill),
      });

      if (!res.ok) throw new Error("Failed to save skill");

      const { skill } = await res.json();

      if (method === "POST") {
        setSkills([...skills, skill]);
        toast.success("Skill created successfully!");
      } else {
        setSkills(skills.map((s) => (s.id === skill.id ? skill : s)));
        toast.success("Skill updated successfully!");
      }

      setIsEditing(false);
      setCurrentSkill({});
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;

    try {
      const res = await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete skill");

      setSkills(skills.filter((s) => s.id !== id));
      toast.success("Skill deleted.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete skill.");
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Portfolio / Capabilities</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Technical Skills
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Organize your frontend, backend, and tooling proficiency ({skills.length} total).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setCurrentSkill({ category: "frontend", display_order: 0, proficiency: 85 });
            setIsEditing(true);
          }}
          className="btn-primary px-4 py-2.5 text-xs self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" aria-hidden="true" />
          <span>Add Skill</span>
        </button>
      </div>

      {/* Create / Edit Form */}
      {isEditing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[var(--border-strong)] p-6 sm:p-7 shadow-card space-y-5"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {currentSkill.id ? "Edit Skill" : "New Technical Skill"}
            </h2>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              aria-label="Close form"
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-base)] transition-colors"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Name *
              </label>
              <input
                required
                type="text"
                value={currentSkill.name || ""}
                onChange={(e) => setCurrentSkill({ ...currentSkill, name: e.target.value })}
                placeholder="e.g. Next.js"
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Category *
              </label>
              <select
                required
                value={currentSkill.category || "frontend"}
                onChange={(e) => setCurrentSkill({ ...currentSkill, category: e.target.value })}
                className="input-field"
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="tools">Tools &amp; Others</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Icon (name or URL)
              </label>
              <input
                type="text"
                value={currentSkill.icon || ""}
                onChange={(e) => setCurrentSkill({ ...currentSkill, icon: e.target.value })}
                placeholder="SiNextdotjs"
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Proficiency (1–100)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={currentSkill.proficiency ?? 80}
                onChange={(e) =>
                  setCurrentSkill({ ...currentSkill, proficiency: Number(e.target.value) })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={currentSkill.display_order ?? 0}
                onChange={(e) =>
                  setCurrentSkill({ ...currentSkill, display_order: Number(e.target.value) })
                }
                className="input-field"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="btn-ghost px-4 py-2 text-xs"
            >
              Cancel
            </button>
            <button type="submit" disabled={isSaving} className="btn-primary px-5 py-2 text-xs">
              <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSaving ? "Saving..." : "Save Skill"}</span>
            </button>
          </div>
        </form>
      )}

      {/* 3-Column Domain Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {CATEGORIES.map(({ key, label }) => {
          const catSkills = skills
            .filter((s) => s.category === key)
            .sort((a, b) => a.display_order - b.display_order);

          return (
            <div
              key={key}
              className="rounded-2xl border border-[var(--border)] p-5 shadow-card space-y-4"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {label}
                </h3>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
                  {catSkills.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {catSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="rounded-xl border border-[var(--border)] hover:border-[var(--border-strong)] p-3.5 transition-colors group"
                    style={{ background: "var(--bg-base)" }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-[var(--accent-primary)] font-semibold">
                          {skill.proficiency}%
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentSkill(skill);
                            setIsEditing(true);
                          }}
                          title="Edit"
                          className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                        >
                          <FiEdit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(skill.id)}
                          title="Delete"
                          className="p-1 rounded-md text-[var(--text-muted)] hover:text-rose-500 transition-colors"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div
                      className="h-1.5 rounded-full overflow-hidden"
                      style={{ background: "var(--bg-surface-elevated)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(100, Math.max(5, skill.proficiency || 0))}%`,
                          background: "var(--accent-primary)",
                        }}
                      />
                    </div>
                  </div>
                ))}

                {catSkills.length === 0 && (
                  <p className="text-xs font-mono text-[var(--text-muted)] py-6 text-center">
                    No skills in {label.toLowerCase()} yet.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
