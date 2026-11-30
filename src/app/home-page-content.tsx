import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import SkillSection from '@/components/SkillSection';
import ScrollProgress from '@/components/ScrollProgress';
import data from '@/data/data.json';
import { FilterProvider } from '@/context/FilterContext';

const GitHubSection = dynamic(() => import('@/components/GitHubSection'), { ssr: false });
const Achievements = dynamic(() => import('@/components/Achievements'), { ssr: true });
const TimelineSection = dynamic(() => import('@/components/TimelineSection'), { ssr: true });
const Contact = dynamic(() => import('@/components/Contact'), { ssr: true });
const ReviewForm = dynamic(() => import('@/components/ReviewForm'), { ssr: false });

export default function HomePageContent({
  dbProjects,
  dbSkills,
}: {
  dbProjects?: any[];
  dbSkills?: any[];
}) {
  const mappedProjects =
    dbProjects && dbProjects.length > 0
      ? dbProjects.map((p) => {
          const matching = data.projects.find(
            (dp: any) =>
              dp.title.toLowerCase() === (p.title || '').toLowerCase() ||
              dp.id === String(p.id)
          );
          const techStack: string[] = p.tech_stack || matching?.technologies || [];
          const techStr = techStack.join(' ').toLowerCase();

          let category = p.category || matching?.category;
          if (!category) {
            if (/flutter|android|react native|mobile|ios/i.test(techStr) || /app|flexpath/i.test(p.title || '')) {
              category = 'Mobile App';
            } else if (/python|scikit|pandas|machine learning|deep learning|keras|tensorflow|ai|regression|predict/i.test(techStr)) {
              category = 'AI/ML';
            } else if (/iot|esp32|micropython|arduino|sensor|drainage/i.test(techStr)) {
              category = 'IoT';
            } else if (/security|encryption|aes|argon|cyber|shield|vault/i.test(techStr)) {
              category = 'Cybersecurity';
            } else if (/next\.js|react|mongo|node|express|mern|php|sql|mysql|ecommerce/i.test(techStr)) {
              category = 'Web Development';
            } else {
              category = 'Full Stack';
            }
          }

          const dbImg = typeof p.image_url === 'string' ? p.image_url.trim() : '';
          const fallbackImages = matching?.images || [];
          const mergedImages = dbImg
            ? [dbImg, ...fallbackImages.filter((img: string) => img !== dbImg)]
            : fallbackImages;

          return {
            id: p.id,
            title: p.title,
            description: p.description,
            images: mergedImages,
            githubUrl: p.github_url || matching?.githubUrl || '',
            liveUrl: p.live_url || matching?.liveUrl || '',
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
      <main className="min-h-screen" style={{ background: 'var(--bg-base)' }}>
        {/* 00 — Cinematic Dhaka-Night Video Hero */}
        <Hero name={data.name} title={data.title} />

        {/* 01 — Editorial About, Dual Portraits & Core Engineering Craft */}
        <About aboutMe={data.aboutMe} />

        {/* 02 — Selected Projects Showcase */}
        <Projects projects={mappedProjects} />

        {/* 03 — Capabilities & Tech Stack Matrix */}
        <section
          id="skills"
          className="py-24 sm:py-32 border-t border-[var(--border)] overflow-x-clip"
          style={{ background: 'var(--bg-base)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SkillSection skills={mappedSkills} projects={mappedProjects} />
          </div>
        </section>

        {/* 04 — Live Engineering Activity */}
        <GitHubSection />

        {/* 05 — Recognition & Verified Credentials Ledger */}
        <Achievements />

        {/* 06 — Education & Milestones Rail */}
        <TimelineSection />

        {/* 07 — Inquiry Studio & Feedback */}
        <Contact />
        <ReviewForm />
      </main>
    </FilterProvider>
  );
}
