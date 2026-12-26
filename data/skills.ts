export interface SkillGroup {
  name: string;
  advanced: string[];
  proficient: string[];
}

export const skillGroups: SkillGroup[] = [
  { name: "AI", advanced: ["PyTorch", "TensorFlow"], proficient: ["Computer Vision", "NLP"] },
  {
    name: "Web and mobile",
    advanced: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    proficient: ["React Native", "FastAPI"],
  },
  { name: "Languages", advanced: ["Python", "JavaScript"], proficient: ["C++"] },
  { name: "Data", advanced: [], proficient: ["PostgreSQL", "MongoDB", "Supabase"] },
  { name: "Tools", advanced: ["Git and GitHub"], proficient: [] },
];
