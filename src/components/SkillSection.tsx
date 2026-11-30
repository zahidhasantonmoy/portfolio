'use client';

import SkillsInteractive from './SkillsInteractive';

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface LinkedProjectSummary {
  id: string;
  title: string;
  category: string;
  images?: string[];
  technologies?: string[];
}

interface SkillSectionProps {
  skills: SkillCategory[];
  projects?: LinkedProjectSummary[];
}

const SkillSection = ({ skills, projects = [] }: SkillSectionProps) => {
  return <SkillsInteractive skills={skills} projects={projects} />;
};

export default SkillSection;
