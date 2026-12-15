import React from "react";
import {
  CheckBadgeIcon,
  CalendarIcon,
  MapPinIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";

interface Achievement {
  title: string;
  category: string;
  location: string;
  certificateStatus: string;
  date?: string;
  position?: string;
}

const achievements: Achievement[] = [
  {
    title: "Digital Marketing (TAFE)",
    category: "Professional Training",
    location: "BUBT - TAFE",
    certificateStatus: "Verified",
    date: "Oct 20, 2025",
    position: "Top Performer",
  },
  {
    title: "Cyber Hygiene Training",
    category: "Cybersecurity",
    location: "Google.org & Asia Foundation",
    certificateStatus: "Verified",
    date: "Aug 08, 2025",
    position: "Certified",
  },
  {
    title: "Intro to Machine Learning",
    category: "Data Science",
    location: "Kaggle",
    certificateStatus: "Verified",
    date: "Nov 4, 2025",
    position: "Completed",
  },
  {
    title: "Python Course",
    category: "Programming",
    location: "GeeksforGeeks",
    certificateStatus: "Verified",
    date: "2025",
    position: "Certified",
  },
  {
    title: "Project Showcase (SE Mode)",
    category: "University Competition",
    location: "BUBT (CSE Dept)",
    certificateStatus: "Verified",
    date: "Nov 28, 2024",
    position: "2nd Place",
  },
  {
    title: "Software Development Competition",
    category: "University Competition",
    location: "BUBT (SkillXchange)",
    certificateStatus: "Verified",
    date: "Nov 27, 2024",
    position: "Participant",
  },
  {
    title: "Creative Talent Search",
    category: "Science",
    location: "Govt. of Bangladesh",
    certificateStatus: "Verified",
    date: "Mar 18, 2019",
    position: "Year's Best Talent",
  },
  {
    title: "Folk Song Competition",
    category: "Cultural",
    location: "Dhaka Udyan Govt. College",
    certificateStatus: "Verified",
    date: "2019",
    position: "3rd Place",
  },
  {
    title: "Hamd/Nat Competition",
    category: "Cultural",
    location: "Dhaka Udyan Govt. College",
    certificateStatus: "Verified",
    date: "2019",
    position: "3rd Place",
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="py-16 sm:py-20 bg-[var(--bg-base)] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-2xl mb-10">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
          >
            06
          </span>
          <div className="relative z-10 inline-flex items-center gap-3 mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
              06 · Credentials &amp; Honors
            </span>
            <span className="h-[1px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)]">
            Certifications &amp;{" "}
            <span className="font-serif italic font-normal text-[2.2rem] sm:text-[2.8rem] text-[var(--accent-primary)]">
              verified honors.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-md hover:-translate-y-1 transition-all duration-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[var(--bg-tint)] text-[var(--accent-primary)] border border-[var(--border)]">
                    <TrophyIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.position || item.certificateStatus}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)] font-medium">
                    <CheckBadgeIcon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    {item.certificateStatus}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-4">
                  {item.category}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-1.5 text-xs text-[var(--text-secondary)]">
                <p className="flex items-center gap-2">
                  <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
                {item.date && (
                  <p className="flex items-center gap-2">
                    <CalendarIcon className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" aria-hidden="true" />
                    <span>{item.date}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
