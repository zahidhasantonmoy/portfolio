import Hero from "@/components/Hero";
import EditorialMarquee from "@/components/EditorialMarquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import SkillSection from "@/components/SkillSection";
import Achievements from "@/components/Achievements";
import GitHubSection from "@/components/GitHubSection";
import TimelineSection from "@/components/TimelineSection";
import ReviewForm from "@/components/ReviewForm";
import Contact from "@/components/Contact";
import ScrollProgress from "@/components/ScrollProgress";
import data from "@/data/data.json";
import { FilterProvider } from "@/context/FilterContext";
import type { GitHubStatsResponse } from "@/lib/github-stats";

export default function HomePageContent({
  dbProjects,
  dbSkills,
  githubStats,
  publishedCaseStudySlugs = ["jerseyvault"],
}: {
  dbProjects?: any[];
  dbSkills?: any[];
  githubStats?: GitHubStatsResponse | null;
  publishedCaseStudySlugs?: string[];
}) {
  const mappedProjects =
    dbProjects && dbProjects.length > 0
      ? dbProjects.map((p) => {
          const matching = data.projects.find(
            (dp: any) =>
              dp.title.toLowerCase() === (p.title || "").toLowerCase() ||
              dp.id === String(p.id)
          );
          const techStack: string[] = p.tech_stack || matching?.technologies || [];
          const techStr = techStack.join(" ").toLowerCase();

          let category = p.category || matching?.category;
          if (!category) {
            if (
              /flutter|android|react native|mobile|ios/i.test(techStr) ||
              /app|flexpath/i.test(p.title || "")
            ) {
              category = "Mobile App";
            } else if (
              /python|scikit|pandas|machine learning|deep learning|keras|tensorflow|ai|regression|predict/i.test(
                techStr
              )
            ) {
              category = "AI/ML";
            } else if (/iot|esp32|micropython|arduino|sensor|drainage/i.test(techStr)) {
              category = "IoT";
            } else if (/security|encryption|aes|argon|cyber|shield|vault/i.test(techStr)) {
              category = "Cybersecurity";
            } else if (
              /next\.js|react|mongo|node|express|mern|php|sql|mysql|ecommerce/i.test(techStr)
            ) {
              category = "Web Development";
            } else {
              category = "Full Stack";
            }
          }

          return {
            id: String(p.id),
            title: p.title,
            description: p.description,
            images: p.image_url ? [p.image_url] : matching?.images || [],
            githubUrl: p.github_url || matching?.githubUrl || "",
            liveUrl: p.live_url || matching?.liveUrl || "",
            category,
            technologies: techStack,
          };
        })
      : data.projects;

  let mappedSkills = data.skills;
  if (dbSkills && dbSkills.length > 0) {
    const categories = Array.from(new Set(dbSkills.map((s) => s.category)));
    mappedSkills = categories.map((cat) => ({
      category: cat,
      items: dbSkills.filter((s) => s.category === cat).map((s) => s.name),
    }));
  }

  return (
    <FilterProvider>
      <ScrollProgress />
      <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
        <Hero name={data.name} title={data.title} />
        <EditorialMarquee />
        <About aboutMe={data.aboutMe} />
        <Projects
          projects={mappedProjects}
          publishedCaseStudySlugs={publishedCaseStudySlugs}
        />

        <section
          id="skills"
          className="py-16 sm:py-24 bg-[var(--bg-surface-soft)] border-y border-[var(--border)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative max-w-2xl mb-10">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
              >
                03
              </span>
              <div className="relative z-10 inline-flex items-center gap-3 mb-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
                  03 · Technical Stack
                </span>
                <span className="h-[1px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)]">
                Tools &amp; engineering{" "}
                <span className="font-serif italic font-normal text-[2.2rem] sm:text-[2.8rem] lg:text-[3.05rem] text-[var(--accent-primary)]">
                  capabilities.
                </span>
              </h2>
            </div>
            <SkillSection skills={mappedSkills} />
          </div>
        </section>

        <GitHubSection initialStats={githubStats} />
        <TimelineSection />
        <Achievements />
        <Contact />
        <ReviewForm />
      </main>
    </FilterProvider>
  );
}
