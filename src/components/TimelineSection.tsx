"use client";

import React from "react";
import { FaGraduationCap, FaAward, FaLightbulb } from "react-icons/fa";

const timelineEvents = [
  {
    date: "Ongoing",
    title: "BSc in Computer Science & Engineering",
    institution: "Bangladesh University of Business and Technology (BUBT)",
    description:
      "Pursuing undergraduate engineering studies focused on AI, Machine Learning, and Full-Stack Software Architecture while shipping real-world systems.",
    icon: FaGraduationCap,
    tag: "Education",
  },
  {
    date: "2025",
    title: "Digital Marketing — Top Performer",
    institution: "BUBT - TAFE",
    description:
      "Recognized as Top Performer in comprehensive Digital Marketing, technical SEO, and analytics strategy certification.",
    icon: FaLightbulb,
    tag: "Certification",
  },
  {
    date: "2024",
    title: "2nd Position in Project Showcase",
    institution: "BUBT Brainstorming Week (CSE Dept)",
    description:
      "Awarded 2nd place for software engineering execution, architecture quality, and live demonstration.",
    icon: FaAward,
    tag: "Award",
  },
  {
    date: "2019",
    title: "Higher Secondary Certificate (HSC) — GPA 5.00",
    institution: "Dhaka Udyan Government College",
    description:
      "Completed higher secondary education in Science with a perfect GPA 5.00, building strong quantitative foundations.",
    icon: FaGraduationCap,
    tag: "Education",
  },
  {
    date: "2019",
    title: "Best Talent of the Year",
    institution: "Creative Talent Search · Govt. of Bangladesh",
    description:
      "Honored nationally for creativity, analytical capability, and scientific curiosity.",
    icon: FaAward,
    tag: "Award",
  },
  {
    date: "2017",
    title: "Secondary School Certificate (SSC) — GPA 4.78",
    institution: "Moharkaya High School",
    description:
      "Completed secondary studies where my early interest in software and problem-solving began.",
    icon: FaGraduationCap,
    tag: "Education",
  },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-20 sm:py-24 bg-[var(--bg-base)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="ocean-pill mb-3">06 · Journey</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Academic foundations &amp; key milestones.
          </h2>
        </div>

        <div className="relative">
          {/* Vertical Ocean Depth Line */}
          <div
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#03045E] via-[#0077B6] to-[#00B4D8]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {timelineEvents.map((event, idx) => {
              const Icon = event.icon;
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={`${event.title}-${idx}`}
                  className={`relative flex items-start md:items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Milestone Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-[#03045E] to-[#0077B6] dark:from-[#0077B6] dark:to-[#00B4D8] text-white dark:text-[#020520] flex items-center justify-center shadow-ocean-sm ring-4 ring-[var(--bg-base)] z-10">
                    <Icon size={16} aria-hidden="true" />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                      isEven ? "md:pr-4" : "md:pl-4"
                    }`}
                  >
                    <div className="ocean-card rounded-3xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#CAF0F8] text-[#03045E] dark:bg-[#0077B6]/30 dark:text-[#CAF0F8]">
                          {event.date}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                          {event.tag}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-1">
                        {event.title}
                      </h3>
                      <p className="text-sm font-semibold text-[var(--accent-primary)] mb-2.5">
                        {event.institution}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
