import Hero from "@/components/Hero";
import HomeAboutPreview from "@/components/HomeAboutPreview";
import HomeServicesPreview from "@/components/HomeServicesPreview";
import SelectedWork from "@/components/SelectedWork";
import HomeBlogPreview from "@/components/HomeBlogPreview";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import data from "@/data/data.json";
import { mapProjectsWithFallback } from "@/lib/projects";
import type { GitHubStatsResponse } from "@/lib/github-stats";
import type { Post } from "@/types/blog";

export default function HomePageContent({
  dbProjects,
  publishedCaseStudySlugs = ["jerseyvault"],
  latestPosts = [],
}: {
  dbProjects?: any[];
  dbSkills?: any[];
  githubStats?: GitHubStatsResponse | null;
  publishedCaseStudySlugs?: string[];
  latestPosts?: Post[];
}) {
  const mappedProjects = mapProjectsWithFallback(dbProjects);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Hero name={data.name} title={data.title} />
      <Reveal>
        <HomeAboutPreview />
      </Reveal>
      <Reveal>
        <HomeServicesPreview />
      </Reveal>
      <Reveal>
        <SelectedWork
          projects={mappedProjects}
          publishedCaseStudySlugs={publishedCaseStudySlugs}
        />
      </Reveal>
      <Reveal>
        <HomeBlogPreview posts={latestPosts} />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
}
