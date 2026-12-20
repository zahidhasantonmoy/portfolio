export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  description: string;
}

// Newest first
export const education: EducationEntry[] = [
  {
    degree: "B.Sc in Computer Science & Engineering",
    institution: "Bangladesh University of Business and Technology (BUBT)",
    period: "Ongoing",
    grade: "In progress",
    description:
      "Focused on software engineering, AI and machine learning, and systems architecture while shipping real-world products.",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "Dhaka Udyan Government College",
    period: "2019",
    grade: "GPA 5.00",
    description:
      "Completed higher secondary education in Science with a perfect GPA, building strong quantitative foundations.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Moharkaya High School",
    period: "2017",
    grade: "GPA 4.78",
    description:
      "Where my early interest in software and problem-solving began.",
  },
];
