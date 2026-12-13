import React from "react";
import AboutInteractive from "./AboutInteractive";

interface AboutProps {
  aboutMe: string;
}

const About = ({ aboutMe }: AboutProps) => {
  const paragraphs = aboutMe
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[var(--bg-surface-soft)] border-y border-[var(--border)] relative overflow-hidden"
    >
      <AboutInteractive paragraphs={paragraphs} />
    </section>
  );
};

export default About;
