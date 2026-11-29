'use client';

import SkillsInteractive from './SkillsInteractive';

interface SkillCategory {
  category: string;
  items: string[];
}

interface SkillSectionProps {
  skills: SkillCategory[];
}

const SkillSection = ({ skills }: SkillSectionProps) => {
  return <SkillsInteractive skills={skills} />;
};

export default SkillSection;
