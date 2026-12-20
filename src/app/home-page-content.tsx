import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import CapabilitiesAndStack from "@/components/CapabilitiesAndStack";
import AboutAndHighlights from "@/components/AboutAndHighlights";
import Contact from "@/components/Contact";
import data from "@/data/data.json";
import { mapProjectsWithFallback } from "@/lib/projects";
import type { GitHubStatsResponse } from "@/lib/github-stats";

export default function HomePageContent({
  dbProjects,
  publishedCaseStudySlugs = ["jerseyvault"],
}: {
  dbProjects?: any[];
  dbSkills?: any[];
  githubStats?: GitHubStatsResponse | null;
  publishedCaseStudySlugs?: string[];
}) {
  const mappedProjects = mapProjectsWithFallback(dbProjects);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Hero name={data.name} title={data.title} />
      <SelectedWork
        projects={mappedProjects}
        publishedCaseStudySlugs={publishedCaseStudySlugs}
      />
      <CapabilitiesAndStack />
      <AboutAndHighlights />
      <Contact />
    </main>
  );
}
