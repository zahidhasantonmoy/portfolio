"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiGithub,
  FiExternalLink,
  FiX,
  FiFolder,
  FiCheck,
} from "react-icons/fi";

type Project = {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  github_url: string;
  live_url: string;
  image_url: string;
  display_order: number;
};

export default function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const url = currentProject.id
        ? `/api/admin/projects/${currentProject.id}`
        : `/api/admin/projects`;
      const method = currentProject.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...currentProject,
          tech_stack: Array.isArray(currentProject.tech_stack)
            ? currentProject.tech_stack
            : ((currentProject.tech_stack as unknown as string) || "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
        }),
      });

      if (!res.ok) throw new Error("Failed to save project");

      const { project } = await res.json();

      if (method === "POST") {
        setProjects([project, ...projects]);
        toast.success("Project created successfully!");
      } else {
        setProjects(projects.map((p) => (p.id === project.id ? project : p)));
        toast.success("Project updated successfully!");
      }

      setIsEditing(false);
      setCurrentProject({});
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete project");

      setProjects(projects.filter((p) => p.id !== id));
      toast.success("Project deleted.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete project.");
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Portfolio / Projects</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Shipped Projects
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Manage portfolio builds, live demos, tech stacks, and showcase order ({projects.length}{" "}
            total).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setCurrentProject({ display_order: projects.length });
            setIsEditing(true);
          }}
          className="btn-primary px-4 py-2.5 text-xs self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" aria-hidden="true" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Create / Edit Studio Form */}
      {isEditing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[var(--border-strong)] p-6 sm:p-7 shadow-card space-y-5"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {currentProject.id ? "Edit Project" : "New Portfolio Project"}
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
                Title *
              </label>
              <input
                required
                type="text"
                value={currentProject.title || ""}
                onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                placeholder="e.g. Jerseyvault"
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Tech Stack (comma separated) *
              </label>
              <input
                required
                type="text"
                value={
                  Array.isArray(currentProject.tech_stack)
                    ? currentProject.tech_stack.join(", ")
                    : currentProject.tech_stack || ""
                }
                onChange={(e) =>
                  setCurrentProject({
                    ...currentProject,
                    tech_stack: e.target.value as unknown as string[],
                  })
                }
                placeholder="Next.js, React, TypeScript, Supabase"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={currentProject.description || ""}
              onChange={(e) =>
                setCurrentProject({ ...currentProject, description: e.target.value })
              }
              placeholder="Describe the architecture, problem solved, and key features..."
              className="input-field resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                GitHub URL
              </label>
              <input
                type="url"
                value={currentProject.github_url || ""}
                onChange={(e) =>
                  setCurrentProject({ ...currentProject, github_url: e.target.value })
                }
                placeholder="https://github.com/..."
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Live URL
              </label>
              <input
                type="url"
                value={currentProject.live_url || ""}
                onChange={(e) => setCurrentProject({ ...currentProject, live_url: e.target.value })}
                placeholder="https://..."
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Image URL
              </label>
              <input
                type="text"
                value={currentProject.image_url || ""}
                onChange={(e) =>
                  setCurrentProject({ ...currentProject, image_url: e.target.value })
                }
                placeholder="https://... or /images/..."
                className="input-field"
              />
            </div>
          </div>

          <div className="max-w-xs">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Display Order (lower appears first)
            </label>
            <input
              type="number"
              value={currentProject.display_order ?? 0}
              onChange={(e) =>
                setCurrentProject({ ...currentProject, display_order: Number(e.target.value) })
              }
              className="input-field"
            />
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
              <span>{isSaving ? "Saving..." : "Save Project"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl border border-[var(--border)] hover:border-[var(--border-strong)] p-5 shadow-card flex flex-col justify-between gap-4 transition-colors"
            style={{ background: "var(--bg-surface)" }}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-12 h-9 rounded-lg object-cover border border-[var(--border)] flex-shrink-0"
                    />
                  ) : (
                    <span
                      className="w-10 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)] flex-shrink-0"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <FiFolder className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      Order #{project.display_order}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Live URL"
                      className="w-8 h-8 rounded-lg border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open GitHub Repo"
                      className="w-8 h-8 rounded-lg border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <FiGithub className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech_stack?.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-[var(--border)] text-[var(--text-secondary)]"
                    style={{ background: "var(--bg-base)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={() => {
                  setCurrentProject(project);
                  setIsEditing(true);
                }}
                className="btn-ghost px-3 py-1.5 text-xs"
              >
                <FiEdit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 text-xs font-medium transition-colors"
              >
                <FiTrash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>
          </article>
        ))}

        {projects.length === 0 && (
          <div
            className="col-span-full text-center py-14 rounded-2xl border border-dashed border-[var(--border-strong)]"
            style={{ background: "var(--bg-surface)" }}
          >
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              No projects in database yet
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Click &ldquo;Add Project&rdquo; above to publish a new portfolio build.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
