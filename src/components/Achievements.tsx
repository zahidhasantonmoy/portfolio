"use client";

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
      className="py-20 sm:py-24 bg-[var(--bg-surface-soft)] border-y border-[var(--border)] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="ocean-pill mb-3">05 · Credentials &amp; Honors</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Certifications, competitions &amp; verified milestones.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="ocean-card rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden"
            >
              <div
                className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0077B6] to-[#00B4D8]"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#CAF0F8] text-[#03045E] dark:bg-[#0077B6]/30 dark:text-[#CAF0F8]">
                    <TrophyIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.position || item.certificateStatus}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--accent-primary)] font-semibold">
                    <CheckBadgeIcon className="w-4 h-4" aria-hidden="true" />
                    {item.certificateStatus}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-4">
                  {item.category}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-1.5 text-xs text-[var(--text-secondary)]">
                <p className="flex items-center gap-2">
                  <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-secondary)] flex-shrink-0" aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
                {item.date && (
                  <p className="flex items-center gap-2">
                    <CalendarIcon className="w-3.5 h-3.5 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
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
